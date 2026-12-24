import { transform } from 'lightningcss';
import postcss from 'postcss';
import parseValue from 'postcss-value-parser';

export function parseCss(file, css, error) {
    let warnings = [];
    try {
        warnings = transform({ filename: file, code: Buffer.from(css), errorRecovery: false, minify: false }).warnings;
    } catch (cause) {
        error(file, cause.loc?.line, 'strict-parse', cause.message);
        // Recovered CSS is discarded. Recovery can only add diagnostics to a rejected input.
        try {
            warnings = transform({
                filename: file,
                code: Buffer.from(css),
                errorRecovery: true,
                minify: false
            }).warnings;
        } catch {
            // The original strict failure remains fatal.
        }
    }
    for (const warning of warnings) error(file, warning.loc?.line, 'unapproved-warning', warning.message);
    const document = { file, records: [], imports: [] };
    try {
        const ast = postcss.parse(css, { from: file });
        ast.walkDecls((declaration) => {
            let parent = declaration.parent;
            let selector = '';
            const conditions = [];
            while (parent) {
                if (parent.type === 'rule' && !selector) selector = parent.selector;
                if (parent.type === 'atrule' && ['media', 'supports', 'container'].includes(parent.name))
                    conditions.unshift(parent.name + ':' + parent.params);
                parent = parent.parent;
            }
            document.records.push({
                file,
                line: declaration.source.start.line,
                selector,
                conditions,
                ownConditions: conditions,
                important: Boolean(declaration.important),
                property: declaration.prop,
                value: declaration.value,
                refs: references(declaration.value)
            });
        });
        ast.walkAtRules('import', (rule) =>
            document.imports.push({ params: rule.params, line: rule.source.start.line })
        );
    } catch (cause) {
        error(file, cause.line, 'css-structure', cause.reason || cause.message);
    }
    return document;
}
function references(value) {
    const refs = [];
    function collect(nodes, guardedBy = []) {
        for (const node of nodes) {
            if (node.type !== 'function') continue;
            if (node.value.toLowerCase() !== 'var') {
                collect(node.nodes, guardedBy);
                continue;
            }
            const comma = node.nodes.findIndex((item) => item.type === 'div' && item.value === ',');
            const argument = node.nodes
                .slice(0, comma < 0 ? undefined : comma)
                .filter((item) => !['space', 'comment'].includes(item.type));
            const name = argument.length === 1 && argument[0].type === 'word' ? argument[0].value : '';
            refs.push({ name, valid: /^--[\w-]+$/.test(name), fallback: comma >= 0, guardedBy });
            if (comma >= 0) collect(node.nodes.slice(comma + 1), [...guardedBy, name]);
        }
    }
    collect(parseValue(value).nodes);
    return refs;
}
function guarded(ref, scope) {
    return ref.guardedBy.some((name) => {
        const definition = scope.get(name);
        return definition && !/^(?:initial|unset|inherit|revert|revert-layer)$/i.test(definition.value.trim());
    });
}
function visibleValue(value) {
    const ast = parseValue(value);
    ast.walk((node) => {
        if (node.type === 'string' || node.type === 'comment') {
            node.type = 'word';
            node.value = '';
        }
    });
    return ast.toString();
}
export function importParts(params) {
    const nodes = parseValue(params).nodes.filter((node) => !['space', 'comment'].includes(node.type));
    const first = nodes[0];
    const url = first?.type === 'function' && first.value === 'url' ? first.nodes[0]?.value : first?.value;
    const rest = parseValue.stringify(nodes.slice(1)).trim();
    return { url, conditions: rest ? ['media:' + rest] : [] };
}
function context(conditions) {
    const result = {};
    for (const condition of conditions) {
        const scheme = condition.match(/prefers-color-scheme:\s*(light|dark)/);
        const contrast = condition.match(/prefers-contrast:\s*(no-preference|less|more|custom)/);
        if (scheme) result.scheme = scheme[1];
        if (contrast) result.contrast = ['more', 'custom'].includes(contrast[1]) ? 'high' : 'normal';
        if (!scheme && !contrast) result[condition] = true;
    }
    return result;
}
function activeIn(own, scenario) {
    return Object.keys(own).every((key) => scenario[key] === own[key]);
}
const selectors = new Map();
function describeSelector(selector) {
    if (!selectors.has(selector))
        selectors.set(selector, {
            root: selector.split(',').some((part) => /^\s*(?::root|html)(?:\[[^\]]*\])?\s*$/.test(part)),
            classes: new Set(selector.match(/\.[a-zA-Z_][\w-]*/g) || []),
            parts: selector.split(',').map((part) => ({
                classes: part.match(/\.[a-zA-Z_][\w-]*/g) || [],
                states: part.match(/:(?:hover|active|focus(?:-within|-visible)?|disabled|checked)(?![\w-])/g) || []
            }))
        });
    return selectors.get(selector);
}
const rootSelector = (selector) => describeSelector(selector).root;
function localScope(definition, consumer) {
    if (definition === consumer) return true;
    const consumerClasses = describeSelector(consumer).classes;
    return describeSelector(definition).parts.some(({ classes: definedClasses, states }) => {
        if (states.some((state) => !consumer.includes(state))) return false;
        if (!definedClasses.length) return false;
        if (
            definedClasses.every((name) =>
                [...consumerClasses].some((own) => own === name || own.startsWith(name + '--'))
            )
        )
            return true;
        // BEM blocks supply inherited variables to their elements; sibling elements do not.
        return (
            definedClasses.length === 1 &&
            !definedClasses[0].includes('__') &&
            [...consumerClasses].some((name) => name.startsWith(definedClasses[0] + '__'))
        );
    });
}
function runtimeInput(record, name) {
    return (
        name === '--deg' &&
        /(?:packages\/styles\/src|dist\/packages\/styles\/dist)\/(?:timepicker|fundamental-styles)\.(?:css|scss)$/.test(
            record.file
        ) &&
        record.property === 'transform' &&
        record.selector.split(',').every((selector) => /\.fd-time-picker__(?:item|clock-item)(?![\w-])/.test(selector))
    );
}
export const inheritedTypographyContracts = [
    ['.fd-notification-group__growing-item-title', 'font-family', '--fdNotification_Growing_Item_Title_Font_Family'],
    ['.fd-notification-group__growing-item-title', 'font-size', '--fdNotification_Growing_Item_Title_Font_Size'],
    ['.fd-notification-group__growing-item-title', 'font-weight', '--fdNotification_Growing_Item_Title_Font_Weight'],
    ['.fd-notification-group__header-title', 'font-size', '--fdNotification_Group_Header_Title_Font_Size'],
    ['.fd-notification-group__header-title', 'font-weight', '--fdNotification_Group_Header_Title_Font_Weight']
];
function inheritedTypography(record, name, theme, scenario) {
    // The accepted HC contract preserves parent inheritance and these exact consumer hooks.
    const match = theme.match(/(?:^|\/)sap_(?:fiori_3|horizon)_(hcb|hcw|set)\.(?:scss|css)$/);
    return (
        match &&
        (match[1] !== 'set' || scenario.contrast === 'high') &&
        /(?:packages\/styles\/src|dist\/packages\/styles\/dist)\/(?:notification|fundamental-styles)\.(?:scss|css)$/.test(
            record.file
        ) &&
        inheritedTypographyContracts.some(
            ([selector, property, token]) =>
                record.selector === selector && record.property === property && name === token
        )
    );
}
const prepared = new WeakMap();
function prepare(records) {
    if (prepared.has(records)) return prepared.get(records);
    const entries = records.map((record) => ({
        record,
        key: JSON.stringify([record.file, record.line, record.selector, record.property, record.conditions]),
        branch: context(record.conditions),
        root: rootSelector(record.selector),
        literalSass: /(?:\b(?:map|math|list|string|color)\.[a-z-]+\s*\(|\$[a-zA-Z_][\w-]*|#\{)/.test(
            visibleValue(record.value)
        )
    }));
    const result = { entries, active: new Map() };
    prepared.set(records, result);
    return result;
}
function activeEntries(preparation, scenario) {
    const key = JSON.stringify(scenario);
    if (!preparation.active.has(key))
        preparation.active.set(
            key,
            preparation.entries.filter((entry) => activeIn(entry.branch, scenario))
        );
    return preparation.active.get(key);
}
export function analyze(records, theme, themeRecords, error) {
    const started = performance.now();
    const own = prepare(records);
    const themed = prepare(themeRecords);
    const all = [...new Map([...themed.entries, ...own.entries].map((entry) => [entry.key, entry])).values()];
    const contexts = [
        ...new Map(
            all.filter((entry) => entry.root).map((entry) => [JSON.stringify(entry.branch), entry.branch])
        ).values()
    ].filter((branch) => Object.keys(branch).length);
    const bases = contexts.length ? contexts : [{}];
    if (all.some((entry) => entry.branch.scheme)) {
        for (const base of [...bases]) for (const scheme of ['light', 'dark']) bases.push({ ...base, scheme });
    }
    const candidates = [];
    const ownContexts = [...new Map(own.entries.map((entry) => [JSON.stringify(entry.branch), entry.branch])).values()];
    for (const base of bases) {
        candidates.push(base);
        for (const own of ownContexts) {
            if (Object.keys(own).every((key) => base[key] === undefined || base[key] === own[key]))
                candidates.push({ ...base, ...own });
        }
    }
    const scenarios = [...new Map(candidates.map((candidate) => [JSON.stringify(candidate), candidate])).values()];
    const preparationMs = performance.now() - started;
    for (const scenario of scenarios) {
        const current = activeEntries(own, scenario);
        const active = [
            ...new Map([...activeEntries(themed, scenario), ...current].map((entry) => [entry.key, entry])).values()
        ];
        const roots = new Map();
        const localIndex = new Map();
        for (const { record, root } of active) {
            if (!record.property.startsWith('--')) continue;
            if (root) roots.set(record.property, record);
            else {
                if (!localIndex.has(record.property)) localIndex.set(record.property, []);
                localIndex.get(record.property).push(record);
            }
        }
        const scopes = new Map();
        const visited = new Map();
        const label = theme + (Object.keys(scenario).length ? ' ' + JSON.stringify(scenario) : '');
        const cycles = new Set();
        for (const { record, root, literalSass } of current) {
            if (!record.refs.length && !literalSass) continue;
            let scope = root ? roots : scopes.get(record.selector);
            if (!scope) {
                const local = new Map();
                const get = (name) => {
                    if (!local.has(name)) {
                        const candidates = localIndex.get(name) || [];
                        let definition = roots.get(name);
                        // Preserve declaration order without materializing unrelated variables for every selector.
                        for (let index = candidates.length - 1; index >= 0; index--) {
                            if (localScope(candidates[index].selector, record.selector)) {
                                definition = candidates[index];
                                break;
                            }
                        }
                        local.set(name, definition);
                    }
                    return local.get(name);
                };
                scope = { get, has: (name) => get(name) !== undefined };
                scopes.set(record.selector, scope);
            }
            function visit(name, chain = [], dependencies = scope) {
                if (chain.includes(name)) {
                    const cycle = [...chain.slice(chain.indexOf(name)), name].join(' -> ');
                    if (!cycles.has(cycle)) {
                        cycles.add(cycle);
                        error(record.file, record.line, 'variable-cycle', 'Custom property dependency cycle ' + cycle, {
                            selector: record.selector,
                            theme: label
                        });
                    }
                    return;
                }
                if (!visited.has(dependencies)) visited.set(dependencies, new Set());
                const complete = visited.get(dependencies);
                if (complete.has(name)) return;
                const definition = dependencies.get(name);
                if (!definition) return;
                const nextScope = rootSelector(definition.selector) ? roots : dependencies;
                for (const ref of definition.refs.filter((item) => item.valid)) {
                    if (!nextScope.has(ref.name) && !ref.fallback && !guarded(ref, nextScope))
                        error(
                            definition.file,
                            definition.line,
                            'alias-scope',
                            'Alias ' + name + ' has undefined dependency ' + ref.name,
                            { selector: definition.selector, theme: label, declaration: definition }
                        );
                    visit(ref.name, [...chain, name], nextScope);
                }
                complete.add(name);
            }
            for (const ref of record.refs) {
                if (!ref.valid)
                    error(record.file, record.line, 'invalid-var', 'var() requires a dashed custom property name', {
                        selector: record.selector
                    });
                else {
                    if (
                        !scope.has(ref.name) &&
                        !ref.fallback &&
                        !guarded(ref, scope) &&
                        !runtimeInput(record, ref.name) &&
                        !inheritedTypography(record, ref.name, theme, scenario)
                    )
                        error(
                            record.file,
                            record.line,
                            root ? 'root-alias-scope' : 'undefined-variable',
                            (root ? 'Root alias scope: undefined ' : 'Undefined no-fallback custom property ') +
                                ref.name,
                            { selector: record.selector, theme: label, declaration: record }
                        );
                    visit(ref.name);
                }
            }
            if (record.property.startsWith('--')) visit(record.property);
            if (literalSass)
                error(record.file, record.line, 'literal-sass', 'Literal Sass in CSS value: ' + record.value, {
                    selector: record.selector
                });
        }
    }
    return {
        records: records.length,
        themeRecords: themeRecords.length,
        scenarios: scenarios.length,
        preparationMs,
        elapsedMs: performance.now() - started
    };
}
