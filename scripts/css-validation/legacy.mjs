import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { relative, isAbsolute } from 'node:path';
import selectorParser from 'postcss-selector-parser';
import valueParser from 'postcss-value-parser';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import CleanCSS from 'clean-css';
import cssnano from 'cssnano';
import Placeholder from 'autoprefixer/lib/hacks/placeholder.js';
import PlaceholderShown from 'autoprefixer/lib/hacks/placeholder-shown.js';

export const approvedBaselineSha256 = '7513524a5d178de491c9445d76e4d632b6d98ee0d0cde162feec113251cd8f74';
export function loadLegacyBaseline() {
    const bytes = readFileSync(new URL('./legacy-baseline.json', import.meta.url));
    if (createHash('sha256').update(bytes).digest('hex') !== approvedBaselineSha256)
        throw new Error('Legacy baseline differs from the reviewed ARCHITECT disposition');
    const provenanceBytes = readFileSync(new URL('./legacy-provenance.json', import.meta.url));
    if (
        createHash('sha256').update(provenanceBytes).digest('hex') !==
        '7472eb9924115a867592b83ec1f12fcaa47d7d41260a094d2cfc373d2ac0629f'
    )
        throw new Error('Legacy provenance differs from reviewed source themes');
    return { ...JSON.parse(bytes), allowedThemeFiles: JSON.parse(provenanceBytes).allowedThemeFiles };
}
export function valueNodes(nodes) {
    return nodes
        .filter((node) => !['space', 'comment'].includes(node.type))
        .map((node) => ({
            type: node.type,
            value: node.value,
            ...(node.nodes ? { nodes: valueNodes(node.nodes) } : {})
        }));
}
export function declarationFingerprint(record) {
    const conditions = (record.ownConditions ?? record.conditions).map((condition) => {
        const colon = condition.indexOf(':');
        return { name: condition.slice(0, colon), params: valueNodes(valueParser(condition.slice(colon + 1)).nodes) };
    });
    return JSON.stringify({
        property: record.property,
        value: valueNodes(valueParser(record.value).nodes),
        conditions
    });
}
function canonical(node) {
    if (node.type === 'attribute')
        return {
            type: node.type,
            attribute: node.attribute,
            namespace: node.namespace || null,
            operator: node.operator || null,
            value: node.value || null,
            insensitive: Boolean(node.insensitive),
            ...(node.sensitive || node.raws?.insensitiveFlag?.toLowerCase() === 's' ? { sensitive: true } : {})
        };
    const item = { type: node.type };
    if (node.value !== undefined)
        item.value =
            node.type === 'combinator'
                ? node.value.trim() || ' '
                : node.type === 'pseudo' && [':before', ':after', ':first-line', ':first-letter'].includes(node.value)
                  ? ':' + node.value
                  : node.value;
    if (node.namespace !== undefined) item.namespace = node.namespace;
    if (node.nodes) {
        item.nodes = node.nodes.map(canonical);
        if (node.type === 'root') item.nodes.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
        if (node.type === 'selector') {
            const nodes = [];
            let compound = [];
            const flush = () => {
                if (compound.length > 1)
                    compound = compound.filter((x) => !(x.type === 'universal' && x.value === '*' && !x.namespace));
                if (!compound.some((x) => x.type === 'pseudo' && x.value.startsWith('::')))
                    compound.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
                nodes.push(...compound);
                compound = [];
            };
            for (const child of item.nodes) {
                if (child.type === 'combinator') {
                    flush();
                    nodes.push(child);
                } else compound.push(child);
            }
            flush();
            item.nodes = nodes;
        }
    }
    return item;
}
const selectorCache = new Map();
export function selectorBranches(selector) {
    if (!selectorCache.has(selector))
        selectorCache.set(selector, selectorParser().astSync(selector).nodes.map(canonical));
    return selectorCache.get(selector);
}
const placeholderMappings = new Map();
for (const [Class, original] of [
    [Placeholder, '::placeholder'],
    [PlaceholderShown, ':placeholder-shown']
]) {
    const implementation = new Class(original, []);
    for (const prefix of ['-webkit-', '-moz-', '-ms-', '-moz- old', '-ms- old']) {
        const generated = implementation.prefixed(prefix);
        if (!placeholderMappings.has(generated)) placeholderMappings.set(generated, new Set());
        placeholderMappings.get(generated).add(original);
    }
}
function branchOptions(branch, artifact) {
    const options = [branch];
    function walk(node, path = []) {
        if (artifact && node.type === 'pseudo' && placeholderMappings.has(node.value)) {
            const next = [];
            for (const option of options)
                for (const original of placeholderMappings.get(node.value)) {
                    const copy = structuredClone(option);
                    let target = copy;
                    for (const index of path) target = target.nodes[index];
                    target.value = original;
                    next.push(copy);
                }
            options.push(...next);
        }
        for (const [index, child] of (node.nodes || []).entries()) walk(child, [...path, index]);
    }
    walk(branch);
    return [...new Set(options.map((item) => JSON.stringify(canonical(item))))];
}
export function canonicalFile(file, cwd) {
    let name = isAbsolute(file) ? relative(cwd, file) : file;
    name = name.replace(/^dist\/packages\/(styles|cx|common-css)\/dist\//, 'packages/$1/src/');
    return name.startsWith('packages/') ? name.replace(/\.css$/, '.scss') : name;
}
export function canonicalContext(theme, cwd) {
    const split = theme.indexOf('{');
    const name =
        theme.match(/(sap_[a-z0-9_]+)\.(?:scss|css)/)?.[1] ??
        canonicalFile(split < 0 ? theme : theme.slice(0, split).trim(), cwd);
    if (split < 0) return name;
    const context = JSON.parse(theme.slice(split));
    const normalized = Object.fromEntries(
        Object.entries(context)
            .map(([key, value]) => [key.replace(/ *([():,<>]) */g, '$1'), value])
            .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    );
    return name + JSON.stringify(normalized);
}
const optimized = new Map();
async function optimizedDeclarations(record) {
    const key = JSON.stringify([record.property, record.value, Boolean(record.important)]);
    if (!optimized.has(key))
        optimized.set(
            key,
            (async () => {
                const css =
                    '.legacy-proof{' +
                    record.property +
                    ':' +
                    record.value +
                    (record.important ? '!important' : '') +
                    '}';
                const prefixed = await postcss([autoprefixer({ cascade: true })]).process(css, { from: undefined });
                if (prefixed.warnings().length) throw new Error('Cannot establish prefixed declaration provenance');
                const cleaned = new CleanCSS({ level: 2 }).minify(prefixed.css);
                if (cleaned.errors.length || cleaned.warnings.length)
                    throw new Error('Cannot establish optimized declaration provenance');
                const result = await postcss([
                    cssnano({
                        preset: [
                            'default',
                            {
                                mergeLonghand: true,
                                mergeRules: true,
                                convertValues: true,
                                discardOverridden: true,
                                minifyGradients: true,
                                orderedValues: true,
                                cssDeclarationSorter: true,
                                discardEmpty: true
                            }
                        ]
                    })
                ]).process(cleaned.styles, { from: undefined });
                if (result.warnings().length) throw new Error('Cannot establish optimized declaration provenance');
                const declarations = [];
                result.root.walkDecls((declaration) =>
                    declarations.push({
                        property: declaration.prop,
                        value: declaration.value,
                        important: Boolean(declaration.important),
                        conditions: []
                    })
                );
                return declarations;
            })()
        );
    return optimized.get(key);
}
export function createLegacyClassifier({ baseline, cwd, sourceRecords = async () => [] }) {
    const index = new Map();
    for (const entry of baseline.records) {
        const key = JSON.stringify([entry.file, JSON.stringify(entry.selector), entry.code, entry.message]);
        index.set(key, {
            contexts: new Set(entry.contextIds.map((id) => baseline.contexts[id])),
            fingerprints: new Set(entry.declarationFingerprints)
        });
    }
    const runtimeTransform = declarationFingerprint({
        property: 'transform',
        value: 'translate(-50%) rotate(var(--deg))',
        conditions: []
    });
    const sourceCache = new Map();
    const results = new Map();
    return async (diagnostic) => {
        if (!['undefined-variable', 'alias-scope'].includes(diagnostic.code) || !diagnostic.declaration)
            return { classification: 'blocking' };
        const declaration = diagnostic.declaration;
        const artifact = diagnostic.file.startsWith('dist/packages/');
        const file = canonicalFile(diagnostic.file, cwd);
        const fingerprint = declarationFingerprint(declaration);
        const themeFile = canonicalFile((diagnostic.theme || '').split(' {')[0], cwd);
        if (!baseline.allowedThemeFiles.includes(themeFile)) return { classification: 'blocking' };
        const context = canonicalContext(diagnostic.theme || '', cwd);
        const cacheKey = JSON.stringify([
            file,
            artifact,
            diagnostic.selector,
            diagnostic.code,
            diagnostic.message,
            context,
            fingerprint,
            Boolean(declaration.important)
        ]);
        if (results.has(cacheKey)) return results.get(cacheKey);
        let branches;
        try {
            branches = selectorBranches(diagnostic.selector);
        } catch {
            return { classification: 'blocking' };
        }
        const matched = [];
        for (const branch of branches) {
            let proof;
            for (const selector of branchOptions(branch, artifact)) {
                const entry = index.get(JSON.stringify([file, selector, diagnostic.code, diagnostic.message]));
                if (!entry?.contexts.has(context)) continue;
                if (!artifact) {
                    if (!declaration.important && entry.fingerprints.has(fingerprint))
                        proof = { source: file, fingerprint };
                } else {
                    if (!sourceCache.has(file)) {
                        const bySelector = new Map();
                        for (const source of await sourceRecords(file))
                            for (const branch of selectorBranches(source.selector)) {
                                const key = JSON.stringify(branch);
                                if (!bySelector.has(key)) bySelector.set(key, []);
                                bySelector.get(key).push(source);
                            }
                        sourceCache.set(file, bySelector);
                    }
                    for (const source of sourceCache.get(file).get(selector) || []) {
                        const sourceFingerprint = declarationFingerprint(source);
                        const runtimeInput =
                            diagnostic.code === 'undefined-variable' &&
                            diagnostic.message === 'Undefined no-fallback custom property --deg' &&
                            [
                                'packages/styles/src/timepicker.scss',
                                'packages/styles/src/fundamental-styles.scss'
                            ].includes(file) &&
                            diagnostic.selector === '.fd-time-picker__item' &&
                            source.selector === '.fd-time-picker__item' &&
                            declaration.property === '-webkit-transform' &&
                            sourceFingerprint === runtimeTransform;
                        if (source.important || (!entry.fingerprints.has(sourceFingerprint) && !runtimeInput)) continue;
                        if (!selectorBranches(source.selector).some((item) => JSON.stringify(item) === selector))
                            continue;
                        const output = await optimizedDeclarations(source);
                        if (
                            output.some(
                                (item) =>
                                    item.important === Boolean(declaration.important) &&
                                    declarationFingerprint({
                                        ...item,
                                        conditions: source.ownConditions ?? source.conditions
                                    }) === fingerprint
                            )
                        ) {
                            proof = {
                                source: file,
                                fingerprint: sourceFingerprint,
                                ...(runtimeInput
                                    ? { runtimeInput: 'documented timepicker --deg transform; exact generated prefix' }
                                    : {})
                            };
                            break;
                        }
                    }
                }
                if (proof) break;
            }
            if (!proof) {
                const result = { classification: 'blocking' };
                results.set(cacheKey, result);
                return result;
            }
            matched.push(proof);
        }
        const runtime = matched.every((proof) => proof.runtimeInput);
        const result = branches.length
            ? {
                  classification: runtime ? 'runtime-input' : 'legacy',
                  ...(runtime
                      ? { runtimeContract: 'documented timepicker --deg' }
                      : {
                            legacyId:
                                'LEGACY-' + createHash('sha256').update(diagnostic.message).digest('hex').slice(0, 12)
                        }),
                  sourceDeclarations: matched
              }
            : { classification: 'blocking' };
        results.set(cacheKey, result);
        return result;
    };
}
