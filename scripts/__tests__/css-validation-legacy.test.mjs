import assert from 'node:assert/strict';
import {
    createLegacyClassifier,
    declarationFingerprint,
    loadLegacyBaseline,
    selectorBranches
} from '../css-validation/legacy.mjs';
import { parseCss, analyze } from '../css-validation.mjs';
const { test } = await import(process.env.VITEST ? 'vitest' : 'node:test');
const cwd = '/fixture';
const baseline = loadLegacyBaseline();
const file = 'packages/styles/src/calendar.scss';
const selector = '.fd-calendar__item--selected .fd-calendar__text';
const property = 'font-family';
const token = '--fdCalendar_Active_Item_Font_Weight';
function declaration(change = {}) {
    return {
        file,
        line: 1,
        selector,
        property,
        value: 'var(' + token + ')',
        conditions: [],
        ownConditions: [],
        important: false,
        ...change
    };
}
function diagnostic(change = {}) {
    return {
        file,
        selector,
        code: 'undefined-variable',
        message: 'Undefined no-fallback custom property ' + token,
        theme: 'packages/styles/theming/sap_fiori_3.scss',
        declaration: declaration(),
        ...change
    };
}
const classifier = (options) => createLegacyClassifier({ baseline, cwd, ...options });
test('reviewed exact legacy diagnostic retains its identity and source fingerprint', async () => {
    const result = await classifier()(diagnostic());
    assert.equal(result.classification, 'legacy');
    assert.match(result.legacyId, /^LEGACY-/);
    assert.equal(result.sourceDeclarations[0].fingerprint, declarationFingerprint(declaration()));
});
for (const [name, change] of [
    ['value', { declaration: declaration({ value: 'calc(var(' + token + ') + 1px)' }) }],
    ['property', { declaration: declaration({ property: 'font-weight' }) }],
    [
        'selector',
        { selector: selector + '.new-state', declaration: declaration({ selector: selector + '.new-state' }) }
    ],
    ['extra selector branch', { selector: selector + ', .new-branch' }],
    ['new theme file', { theme: 'packages/styles/src/new-theme/sap_fiori_3.scss' }],
    ['theme', { theme: 'packages/styles/theming/sap_horizon.scss' }],
    ['new context', { theme: 'packages/styles/theming/sap_fiori_3.scss {"media:(min-width:1px)":true}' }],
    ['reference edge', { message: 'Undefined no-fallback custom property --new-reference' }],
    ['own condition', { declaration: declaration({ ownConditions: ['supports:(display: grid)'] }) }],
    ['priority', { declaration: declaration({ important: true }) }]
])
    test('legacy policy blocks changed ' + name, async () => {
        assert.equal((await classifier()(diagnostic(change))).classification, 'blocking');
    });
test('import closure conditions remain separate from declaration-own conditions', async () => {
    const record = declaration({ conditions: ['media:(prefers-color-scheme: light)'] });
    assert.equal(declarationFingerprint(record), declarationFingerprint(declaration()));
    assert.equal((await classifier()(diagnostic({ declaration: record }))).classification, 'legacy');
});
for (const code of [
    'strict-parse',
    'unapproved-warning',
    'literal-sass',
    'invalid-var',
    'missing-import',
    'unresolved-import',
    'import-cycle',
    'variable-cycle',
    'root-alias-scope',
    'missing-output',
    'missing-root',
    'empty-root',
    'input-mutation',
    'legacy-provenance'
])
    test('legacy policy never admits ' + code, async () => {
        assert.equal((await classifier()(diagnostic({ code }))).classification, 'blocking');
    });
test('alias diagnostics carry the defining declaration, not the consumer', () => {
    const errors = [];
    const records = parseCss('aliases.css', '.block {--outer:var(--missing);color:var(--outer)}', (...errors) =>
        assert.fail(errors.join(':'))
    ).records;
    analyze(records, 'theme', [], (file, line, code, message, context) =>
        errors.push({ file, line, code, message, ...context })
    );
    const alias = errors.find((item) => item.code === 'alias-scope');
    assert.equal(alias.declaration.property, '--outer');
    assert.equal(alias.declaration.value, 'var(--missing)');
});
test('packaged legacy diagnostic requires current paired source fingerprint', async () => {
    const artifact = diagnostic({ file: 'dist/packages/styles/dist/calendar.css' });
    assert.equal((await classifier({ sourceRecords: async () => [declaration()] })(artifact)).classification, 'legacy');
    assert.equal((await classifier({ sourceRecords: async () => [] })(artifact)).classification, 'blocking');
    assert.equal(
        (
            await classifier({ sourceRecords: async () => [declaration({ value: 'var(' + token + ', sans-serif)' })] })(
                artifact
            )
        ).classification,
        'blocking'
    );
});
for (const change of [{ value: 'calc(var(' + token + ') + 1px)' }, { property: 'font-weight' }, { important: true }])
    test('changed packaged declaration blocks ' + JSON.stringify(change), async () => {
        const result = await classifier({ sourceRecords: async () => [declaration()] })(
            diagnostic({ file: 'dist/packages/styles/dist/calendar.css', declaration: declaration(change) })
        );
        assert.equal(result.classification, 'blocking');
    });
test('approved selector normalization retains structure and rejects extra branches', () => {
    assert.deepEqual(selectorBranches('.x[class="value"] > *:before'), selectorBranches('[class=value].x>*::before'));
    assert.notDeepEqual(selectorBranches('.x .y'), selectorBranches('.y .x'));
    assert.throws(() => selectorBranches('.x['));
});
function runtimeCase(sourceChange = {}, artifactChange = {}, diagnosticChange = {}) {
    const source = declaration({
        file: 'packages/styles/src/timepicker.scss',
        selector: '.fd-time-picker__item',
        property: 'transform',
        value: 'translate(-50%) rotate(var(--deg))',
        ...sourceChange
    });
    const artifact = { ...source, property: '-webkit-transform', ...artifactChange };
    return {
        source,
        diagnostic: diagnostic({
            file: 'dist/packages/styles/dist/timepicker.css',
            selector: '.fd-time-picker__item',
            message: 'Undefined no-fallback custom property --deg',
            declaration: artifact,
            ...diagnosticChange
        })
    };
}
test('exact generated timepicker transform retains runtime provenance separately', async () => {
    const item = runtimeCase();
    const result = await classifier({ sourceRecords: async () => [item.source] })(item.diagnostic);
    assert.equal(result.classification, 'runtime-input');
    assert.equal(result.sourceDeclarations[0].fingerprint, declarationFingerprint(item.source));
    assert.match(result.sourceDeclarations[0].runtimeInput, /documented timepicker/);
});
for (const [name, sourceChange, artifactChange, diagnosticChange] of [
    ['value', {}, { value: 'translate(-40%) rotate(var(--deg))' }, {}],
    [
        'source and matching artifact',
        { value: 'translate(-40%) rotate(var(--deg))' },
        { value: 'translate(-40%) rotate(var(--deg))' },
        {}
    ],
    ['selector', {}, {}, { selector: '.other-time-picker' }],
    ['file', {}, {}, { file: 'dist/packages/styles/dist/other.css' }],
    ['condition', {}, { ownConditions: ['media:(min-width: 1px)'] }, {}],
    [
        'source condition',
        { ownConditions: ['media:(min-width: 1px)'] },
        { ownConditions: ['media:(min-width: 1px)'] },
        {}
    ],
    ['priority', {}, { important: true }, {}],
    ['source priority', { important: true }, { important: true }, {}]
])
    test('runtime provenance blocks changed ' + name, async () => {
        const item = runtimeCase(sourceChange, artifactChange, diagnosticChange);
        assert.equal(
            (await classifier({ sourceRecords: async () => [item.source] })(item.diagnostic)).classification,
            'blocking'
        );
    });
test('selector identity preserves explicit attribute sensitivity', () => {
    assert.notDeepEqual(selectorBranches('[dir=rtl s] .item'), selectorBranches('[dir=rtl] .item'));
});
