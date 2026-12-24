import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import * as sass from 'sass';
import { analyze, importParts, inheritedTypographyContracts, parseCss } from './css-validation.mjs';
import { approvedBaselineSha256, createLegacyClassifier, loadLegacyBaseline } from './css-validation/legacy.mjs';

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
const evidenceRoot = process.env.CSS_EVIDENCE_DIR || tmpdir();
mkdirSync(evidenceRoot, { recursive: true });
const run = mkdtempSync(join(evidenceRoot, 'css-validation-' + mode + '-'));
const reportPath = resolve(values.report || join(run, 'report.json'));
if ([...sourceRoots, ...artifactRoots].some((root) => reportPath.startsWith(resolve(cwd, root) + '/'))) {
    console.error('The report must be outside source and production artifact roots.');
    process.exit(2);
}
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
const diagnostics = [];
const diagnosticKeys = new Set();
const inputs = new Map();
const documents = new Map();
const files = [];
const excluded = [];
const mappings = [];
let roots = [];
const timings = [];
const themeRoles = [];
let legacyProvenance = [];
let phase = 'initialization';
let finished = false;
function progress(event) {
    const item = { phase, ...event, atMs: performance.now() };
    appendFileSync(join(run, 'progress.jsonl'), JSON.stringify(item) + '\n');
}
const nextTurn = () => new Promise((done) => setImmediate(done));
function error(file, line, code, message, context = {}) {
    const diagnostic = { file: relative(cwd, file), line: line || 1, code, message, ...context };
    const key = JSON.stringify(diagnostic);
    if (!diagnosticKeys.has(key)) {
        diagnosticKeys.add(key);
        diagnostics.push(diagnostic);
    }
}
function remember(path) {
    const bytes = readFileSync(path);
    inputs.set(path, { path: relative(cwd, path), sha256: hash(bytes), bytes: bytes.length });
    return bytes;
}
function discover(root, extension, partials = false) {
    if (!existsSync(root)) return [];
    const found = [];
    for (const entry of readdirSync(root, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const path = join(root, entry.name);
        if (entry.isDirectory()) found.push(...discover(path, extension, partials));
        else if (entry.isFile() && entry.name.endsWith(extension)) {
            if (partials && entry.name.startsWith('_'))
                excluded.push({
                    path: relative(cwd, path),
                    reason: 'Sass partial; compiled through importing entries'
                });
            else found.push(path);
        }
    }
    return found;
}
function expectedOutput(path) {
    const root = sourceRoots.find((candidate) => path.startsWith(resolve(cwd, candidate) + '/'));
    if (root === 'packages/styles/theming') return null;
    return join('dist/packages', root.split('/')[1], 'dist', relative(resolve(cwd, root), path)).replace(
        /\.scss$/,
        '.css'
    );
}
function document(path, css) {
    if (!documents.has(path)) documents.set(path, parseCss(path, css, error));
    return documents.get(path);
}
function closure(input, conditions = [], stack = []) {
    if (stack.includes(input.file)) {
        error(input.file, 1, 'import-cycle', 'CSS import cycle: ' + [...stack, input.file].join(' -> '));
        return [];
    }
    const records = [];
    for (const rule of input.imports) {
        const { url, conditions: branch } = importParts(rule.params);
        if (!url || /^[a-z]+:/i.test(url) || url.startsWith('//')) {
            error(
                input.file,
                rule.line,
                'unresolved-import',
                'CSS import must resolve to a local inventoried input: ' + url
            );
            continue;
        }
        const candidates = [
            resolve(dirname(input.file), url),
            ...(!/\.[a-z]+$/i.test(url)
                ? [resolve(dirname(input.file), url + (mode === 'source' ? '.scss' : '.css'))]
                : []),
            resolve(cwd, 'node_modules', url),
            resolve(repository, 'node_modules', url)
        ];
        const path = candidates.find(
            (candidate) => documents.has(candidate) || (existsSync(candidate) && !candidate.endsWith('.scss'))
        );
        if (!path) {
            error(input.file, rule.line, 'missing-import', 'Missing CSS import ' + url);
            continue;
        }
        const imported = documents.get(path) || document(path, remember(path).toString());
        records.push(...closure(imported, [...conditions, ...branch], [...stack, input.file]));
    }
    return [
        ...records,
        ...input.records.map((record) => ({ ...record, conditions: [...conditions, ...record.conditions] }))
    ];
}
async function main() {
    phase = 'discovery-compilation-parsing';
    roots = (mode === 'source' ? sourceRoots : artifactRoots).map((root) => {
        const path = resolve(cwd, root);
        const entries = discover(path, mode === 'source' ? '.scss' : '.css', mode === 'source');
        if (!existsSync(path)) error(path, 1, 'missing-root', 'Required ' + mode + ' root is missing');
        else if (!entries.length)
            error(path, 1, 'empty-root', 'Required root is empty: no ' + (mode === 'source' ? 'Sass entries' : 'CSS'));
        for (const entry of entries) {
            const started = performance.now();
            progress({ event: 'entry-start', file: relative(cwd, entry) });
            const input = remember(entry);
            const file = { ...inputs.get(entry), kind: mode === 'source' ? 'source-entry' : 'artifact-input' };
            files.push(file);
            if (mode === 'source') {
                const output = join(run, 'compiled', relative(cwd, entry).replace(/\.scss$/, '.css'));
                const expected = expectedOutput(entry);
                mappings.push({
                    source: relative(cwd, entry),
                    expectedArtifact: expected,
                    exclusion: expected
                        ? null
                        : 'Additional SAP-inclusive audit wrapper; production builds packages/styles/src'
                });
                try {
                    const compiled = sass.compile(entry, { style: 'expanded', logger: sass.Logger.silent });
                    for (const url of compiled.loadedUrls) if (url.protocol === 'file:') remember(fileURLToPath(url));
                    mkdirSync(dirname(output), { recursive: true });
                    writeFileSync(output, compiled.css, { flag: 'wx' });
                    Object.assign(file, {
                        output,
                        outputSha256: hash(compiled.css),
                        outputBytes: Buffer.byteLength(compiled.css)
                    });
                    document(entry, compiled.css);
                } catch (cause) {
                    error(entry, (cause.span?.start.line ?? 0) + 1, 'sass-compilation', cause.message);
                }
            } else document(entry, input.toString());
            const timing = { phase, file: relative(cwd, entry), elapsedMs: performance.now() - started };
            timings.push(timing);
            progress({ ...timing, event: 'entry-end' });
        }
        return { path: root, present: existsSync(path), files: entries.length };
    });
    if (mode === 'artifacts') {
        for (const root of sourceRoots)
            for (const source of discover(resolve(cwd, root), '.scss', true)) {
                const expected = expectedOutput(source);
                mappings.push({
                    source: relative(cwd, source),
                    expectedArtifact: expected,
                    exclusion: expected ? null : 'Additional SAP-inclusive audit wrapper'
                });
                if (expected && !existsSync(resolve(cwd, expected)))
                    error(
                        resolve(cwd, expected),
                        1,
                        'missing-output',
                        'Missing expected production output for ' + relative(cwd, source)
                    );
            }
    }
    phase = 'imports-and-themes';
    await nextTurn();
    const entryDocuments = [...documents.values()];
    console.log(mode + ': discovered ' + files.length + ' inputs; checking imports, tokens and aliases');
    const expanded = new Map(entryDocuments.map((input) => [input.file, closure(input)]));
    const themes = [];
    for (const input of entryDocuments) {
        const name = basename(input.file).replace(/\.(?:scss|css)$/, '');
        if (!name.startsWith('sap_')) continue;
        const vendor = resolve(
            cwd,
            'node_modules/@sap-theming/theming-base-content/content/Base/baseLib',
            name,
            'css_variables.css'
        );
        const vendorRecords = existsSync(vendor) ? closure(document(vendor, remember(vendor).toString())) : [];
        themes.push({ name: relative(cwd, input.file), records: [...vendorRecords, ...expanded.get(input.file)] });
    }
    const libraryThemes = new Set(
        themes
            .filter(
                (theme) =>
                    theme.name.startsWith('packages/styles/src/theming/') ||
                    theme.name.startsWith('dist/packages/styles/dist/theming/')
            )
            .map((theme) => basename(theme.name))
    );
    const componentThemes = themes
        .filter((theme) => {
            // Additional SAP-only audit wrappers remain validated, but are not shipped component themes.
            const auditOnly =
                theme.name.startsWith('packages/styles/theming/') && !libraryThemes.has(basename(theme.name));
            themeRoles.push({ theme: theme.name, role: auditOnly ? 'SAP-only audit wrapper' : 'component theme' });
            return (
                !auditOnly &&
                !themes.some(
                    (other) =>
                        other !== theme &&
                        basename(other.name) === basename(theme.name) &&
                        other.name.startsWith('packages/styles/theming/')
                )
            );
        })
        .map((theme) => {
            const library = themes.find(
                (candidate) =>
                    candidate.name.startsWith('packages/styles/src/theming/') &&
                    basename(candidate.name) === basename(theme.name)
            );
            return library && library !== theme ? { ...theme, records: [...library.records, ...theme.records] } : theme;
        });
    const themesByName = new Map(themes.map((theme) => [theme.name, theme]));
    phase = 'semantic-analysis';
    for (const [index, input] of entryDocuments.entries()) {
        await nextTurn();
        const records = expanded.get(input.file);
        const ownTheme = themesByName.get(relative(cwd, input.file));
        const selected = ownTheme
            ? [ownTheme]
            : themes.length
              ? componentThemes
              : [{ name: relative(cwd, input.file), records: [] }];
        for (const theme of selected) {
            progress({
                event: 'analysis-start',
                file: relative(cwd, input.file),
                theme: theme.name,
                records: records.length,
                themeRecords: theme.records.length
            });
            const metrics = analyze(records, theme.name, theme.records, error);
            const timing = { phase, file: relative(cwd, input.file), theme: theme.name, ...metrics };
            timings.push(timing);
            progress({ ...timing, event: 'analysis-end' });
            await nextTurn();
        }
        if ((index + 1) % 25 === 0)
            console.log(mode + ': semantic checks ' + (index + 1) + '/' + entryDocuments.length);
    }
    phase = 'legacy-classification';
    const provenance = new Map();
    const baseline = loadLegacyBaseline();
    remember(resolve(repository, 'scripts/css-validation/legacy-baseline.json'));
    remember(resolve(repository, 'scripts/css-validation/legacy-provenance.json'));
    const classify = createLegacyClassifier({
        baseline,
        cwd,
        sourceRecords: async (file) => {
            const path = resolve(cwd, file);
            if (!existsSync(path)) return [];
            const input = remember(path);
            try {
                const compiled = sass.compile(path, { style: 'expanded', logger: sass.Logger.silent });
                for (const url of compiled.loadedUrls) if (url.protocol === 'file:') remember(fileURLToPath(url));
                provenance.set(file, { source: file, inputSha256: hash(input), compiledSha256: hash(compiled.css) });
                return parseCss(path, compiled.css, error).records;
            } catch (cause) {
                error(path, 1, 'legacy-provenance', 'Unable to prove current source declaration: ' + cause.message);
                return [];
            }
        }
    });
    for (const diagnostic of diagnostics) Object.assign(diagnostic, await classify(diagnostic));
    legacyProvenance = [...provenance.values()];
    phase = 'reconciliation';
    finish(
        true,
        themes.map((theme) => theme.name)
    );
}
function finish(validationComplete, themes = []) {
    if (finished) return;
    finished = true;
    const before = [...inputs.values()];
    const after = [...inputs.keys()].map((path) => {
        try {
            return { path: relative(cwd, path), sha256: hash(readFileSync(path)) };
        } catch {
            return { path: relative(cwd, path), sha256: null };
        }
    });
    const afterByPath = new Map(after.map((item) => [item.path, item]));
    for (const input of before)
        if (afterByPath.get(input.path)?.sha256 !== input.sha256)
            error(resolve(cwd, input.path), 1, 'input-mutation', 'Validation input changed during inspection');
    for (const diagnostic of diagnostics) diagnostic.classification ??= 'blocking';
    const blocking = diagnostics.filter((item) => item.classification === 'blocking');
    const legacy = diagnostics.filter((item) => item.classification === 'legacy').length;
    const runtimeInputs = diagnostics.filter((item) => item.classification === 'runtime-input').length;
    const report = {
        version: 1,
        mode,
        cwd,
        run,
        status: validationComplete ? (blocking.length ? 'failed' : 'passed') : 'incomplete',
        validationComplete,
        phase,
        timings,
        tools: {
            sass: sass.info,
            lightningcss: JSON.parse(readFileSync(join(repository, 'node_modules/lightningcss/package.json'))).version
        },
        capabilities: {
            compilation: mode === 'source',
            strictParsing: true,
            tokenScope: true,
            literalSassAndAliases: true,
            browser: false
        },
        roots,
        files,
        excluded,
        mappings,
        inputs: before,
        inputsAfter: after,
        themes,
        themeRoles,
        diagnostics,
        counts: {
            files: files.length,
            inputs: before.length,
            errors: blocking.length,
            blocking: blocking.length,
            legacy,
            runtimeInputs,
            diagnostics: diagnostics.length
        },
        legacyPolicy: {
            baselineSha256: approvedBaselineSha256,
            sourceProvenance: legacyProvenance,
            meaning:
                'Exact reviewed pre-existing semantic debt remains visible; a passing regression gate does not mean legacy rendering is correct.'
        },
        runtimeExceptions: [
            {
                name: '--deg',
                files: ['timepicker.css', 'fundamental-styles.css'],
                selector: '.fd-time-picker__item / .fd-time-picker__clock-item',
                property: 'transform; exact source-proven generated -webkit-transform',
                reason: 'Documented clock angle supplied by the consumer through named CSSOM; no global token exemption'
            }
        ],
        inheritedTypographyExceptions: {
            contracts: inheritedTypographyContracts,
            files: ['notification.css/scss', 'fundamental-styles.css/scss'],
            themes: ['sap_fiori_3_hcb', 'sap_fiori_3_hcw', 'sap_horizon_hcb', 'sap_horizon_hcw'],
            wrappers: 'HC branches of sap_fiori_3_set and sap_horizon_set only',
            reason: 'Accepted 05-architect-hc-typography-contract.md: preserve parent inheritance and exact consumer hooks'
        }
    };
    mkdirSync(dirname(reportPath), { recursive: true });
    writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
    writeFileSync(
        join(run, 'manifest.json'),
        JSON.stringify({ owner: 'CSS validator', report: reportPath, inputs: before, mappings }, null, 2),
        { flag: 'wx' }
    );
    for (const item of blocking.slice(0, 30))
        console.error(
            `${item.file}:${item.line}: [${item.code}] ${item.message}${item.theme ? ' (' + item.theme + ')' : ''}`
        );
    console.log(
        `${mode}: ${files.length} files, ${blocking.length} blocking, ${legacy} legacy diagnostics; report ${reportPath}; raw output ${run}`
    );
    process.exitCode = validationComplete && !blocking.length ? 0 : 1;
}
for (const [signal, code] of [
    ['SIGINT', 130],
    ['SIGTERM', 143]
]) {
    process.on(signal, () => {
        error(cwd, 1, 'interrupted', 'Validation interrupted during ' + phase);
        finish(false);
        process.exit(code);
    });
}
try {
    await main();
} catch (cause) {
    process.exitCode = 1;
    console.error('Validation did not complete: ' + cause.message);
    progress({ event: 'validation-incomplete', validationComplete: false, message: cause.message });
    error(cwd, 1, 'validation-incomplete', cause.stack || cause.message);
    finish(false);
}
