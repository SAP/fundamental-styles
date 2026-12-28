import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import * as sass from 'sass';
import { extractModuleCss, inspectCss } from './css-validation.mjs';

const sourceRoots = ['packages/styles/src', 'packages/styles/theming', 'packages/cx/src', 'packages/common-css/src'];
const artifactRoots = ['dist/packages/styles/dist', 'dist/packages/cx/dist', 'dist/packages/common-css/dist'];
const repository = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cwd = process.cwd();
const { values } = parseArgs({ options: { mode: { type: 'string' }, report: { type: 'string' } } });
if (!['source', 'artifacts'].includes(values.mode)) {
    console.error('Usage: node scripts/validate-css.mjs --mode source|artifacts [--report <new-path>]');
    process.exit(2);
}
const mode = values.mode;
const evidence = process.env.CSS_EVIDENCE_DIR || tmpdir();
mkdirSync(evidence, { recursive: true });
const run = mkdtempSync(join(evidence, 'css-validation-' + mode + '-'));
const reportPath = resolve(values.report || join(run, 'report.json'));
if ([...sourceRoots, ...artifactRoots].some((root) => reportPath.startsWith(resolve(root) + sep))) {
    console.error('The report must be outside source and production artifact roots.');
    process.exit(2);
}
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const inputs = new Map();
const files = [];
const diagnostics = [];
const mappings = [];
const excluded = [];
const cache = new Map();
function error(file, code, message, line = 1) {
    diagnostics.push({ file: relative(cwd, file), code, message, line });
}
function remember(file) {
    const bytes = readFileSync(file);
    inputs.set(file, { path: relative(cwd, file), sha256: hash(bytes), bytes: bytes.length });
    return bytes;
}
function discover(root, extensions, partials = false) {
    if (!existsSync(root)) return [];
    const result = [];
    for (const entry of readdirSync(root, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const file = join(root, entry.name);
        if (entry.isDirectory()) result.push(...discover(file, extensions, partials));
        else if (entry.isFile() && extensions.some((extension) => entry.name.endsWith(extension))) {
            if (partials && entry.name.startsWith('_'))
                excluded.push({ path: relative(cwd, file), reason: 'Sass partial' });
            else result.push(file);
        }
    }
    return result;
}
function expectedOutputs(source) {
    const root = sourceRoots.find((candidate) => source.startsWith(resolve(candidate) + sep));
    if (root === 'packages/styles/theming') return null;
    const packageRoot = join('dist/packages', root.split('/')[1], 'dist');
    const name = relative(resolve(root), source).replace(/\.scss$/, '');
    return [join(packageRoot, name + '.css'), join(packageRoot, 'js', name + '.mjs')];
}
function check(css, file, embedded = false) {
    const key = hash(css);
    if (!cache.has(key)) cache.set(key, inspectCss(css, file));
    for (const diagnostic of cache.get(key)) {
        diagnostics.push({
            file: relative(cwd, file),
            ...diagnostic,
            ...(embedded ? { location: 'cssSource payload' } : mode === 'source' ? { location: 'compiled CSS' } : {})
        });
    }
}
const roots = [];
for (const name of mode === 'source' ? sourceRoots : artifactRoots) {
    const root = resolve(name);
    const entries = discover(root, mode === 'source' ? ['.scss'] : ['.css', '.mjs'], mode === 'source');
    roots.push({ path: name, present: existsSync(root), entries: entries.length });
    if (!existsSync(root)) error(root, 'missing-root', 'Required ' + mode + ' root is missing');
    else if (!entries.length) error(root, 'empty-root', 'Required root has no validation inputs');
    for (const file of entries) {
        const bytes = remember(file);
        const item = {
            ...inputs.get(file),
            kind: mode === 'source' ? 'source-entry' : file.endsWith('.mjs') ? 'css-module' : 'css'
        };
        files.push(item);
        if (mode === 'source') {
            const expected = expectedOutputs(file);
            mappings.push({
                source: relative(cwd, file),
                outputs: expected,
                ...(expected ? {} : { exclusion: 'Additional SAP-only source wrapper' })
            });
            try {
                const compiled = sass.compile(file, {
                    style: 'expanded',
                    logger: sass.Logger.silent,
                    loadPaths: [join(cwd, 'node_modules'), join(repository, 'node_modules')]
                });
                for (const url of compiled.loadedUrls) if (url.protocol === 'file:') remember(fileURLToPath(url));
                Object.assign(item, { cssSha256: hash(compiled.css), cssBytes: Buffer.byteLength(compiled.css) });
                check(compiled.css, file);
            } catch (cause) {
                error(file, 'sass-compilation', cause.message, (cause.span?.start.line || 0) + 1);
            }
        } else if (file.endsWith('.mjs')) {
            try {
                check(extractModuleCss(bytes.toString()), file, true);
            } catch (cause) {
                error(file, 'css-module', cause.message);
            }
        } else check(bytes.toString(), file);
    }
}
if (mode === 'artifacts') {
    for (const root of sourceRoots)
        for (const source of discover(resolve(root), ['.scss'], true)) {
            const expected = expectedOutputs(source);
            mappings.push({
                source: relative(cwd, source),
                outputs: expected,
                ...(expected ? {} : { exclusion: 'Additional SAP-only source wrapper' })
            });
            for (const output of expected || [])
                if (!existsSync(output))
                    error(resolve(output), 'missing-output', 'Missing production output for ' + relative(cwd, source));
        }
}
for (const [file, original] of inputs) {
    if (!existsSync(file) || hash(readFileSync(file)) !== original.sha256)
        error(file, 'input-mutation', 'Validation input changed during the scan');
}
const report = {
    schema: 1,
    mode,
    status: diagnostics.length ? 'failed' : 'passed',
    validationComplete: true,
    capabilities: {
        strictCss: true,
        rawSass: true,
        staticCssModules: true,
        outputReconciliation: true,
        semanticTokenScope: false
    },
    roots,
    files,
    inputs: [...inputs.values()],
    mappings,
    excluded,
    diagnostics,
    counts: {
        files: files.length,
        cssModules: files.filter((file) => file.kind === 'css-module').length,
        errors: diagnostics.length
    }
};
mkdirSync(dirname(reportPath), { recursive: true });
writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(
    mode +
        ': ' +
        files.length +
        ' files (' +
        report.counts.cssModules +
        ' CSS modules), ' +
        diagnostics.length +
        ' errors; report ' +
        reportPath
);
for (const diagnostic of diagnostics.slice(0, 12)) {
    const location = diagnostic.location
        ? ' (' +
          (diagnostic.location === 'compiled CSS' ? 'compiled' : diagnostic.location) +
          ' line ' +
          diagnostic.line +
          ')'
        : ':' + diagnostic.line;
    console.error(diagnostic.file + location + ': [' + diagnostic.code + '] ' + diagnostic.message);
}
process.exitCode = diagnostics.length ? 1 : 0;
