import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyze, parseCss } from '../css-validation.mjs';
const { test } = await import(process.env.VITEST ? 'vitest' : 'node:test');

function inspect(css, theme = 'sap_horizon', file = 'packages/styles/src/notification.scss') {
    const diagnostics = [];
    const error = (...args) => diagnostics.push(args);
    analyze(parseCss(file, css, error).records, 'packages/styles/theming/' + theme + '.scss', [], error);
    return diagnostics;
}

function sourceFixture(extra) {
    const parent = process.env.CSS_EVIDENCE_DIR || tmpdir();
    mkdirSync(parent, { recursive: true });
    const root = mkdtempSync(join(parent, 'css-scope-'));
    const files = {
        ...Object.fromEntries(
            ['styles/src', 'styles/theming', 'cx/src', 'common-css/src'].map((name) => [
                'packages/' + name + '/control.scss',
                '.control { color: red; }'
            ])
        ),
        ...extra
    };
    for (const [file, css] of Object.entries(files)) {
        const path = join(root, file);
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, css);
    }
    const report = join(root, 'report.json');
    const result = spawnSync(
        process.execPath,
        [fileURLToPath(new URL('../validate-css.mjs', import.meta.url)), '--mode', 'source', '--report', report],
        { cwd: root, encoding: 'utf8' }
    );
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(readFileSync(report, 'utf8'));
}

test('additional SAP-only wrappers are validated without inventing component theme support', () => {
    const report = sourceFixture({
        'packages/styles/src/thing.scss': '.thing { color: var(--fdTheme); }',
        'packages/styles/src/theming/sap_horizon.scss': ':root { --fdTheme: red; }',
        'packages/styles/theming/sap_belize.scss': ':root { --sapKnown: red; }'
    });
    assert.ok(report.files.some((file) => file.path.endsWith('sap_belize.scss')));
    assert.ok(
        report.themeRoles.some(
            (theme) => theme.theme.endsWith('sap_belize.scss') && theme.role === 'SAP-only audit wrapper'
        )
    );
    assert.equal(report.validationComplete, true);
});

test('extensionless conditional Sass imports resolve to their compiled source entries', () => {
    const report = sourceFixture({
        'packages/styles/src/light.scss': ':root { --branch: red; }',
        'packages/styles/src/dark.scss': ':root { --branch: blue; }',
        'packages/styles/src/wrapper.scss':
            '@import "light" (prefers-color-scheme: light); @import "dark" (prefers-color-scheme: dark); .control { color: var(--branch); }'
    });
    assert.deepEqual(report.diagnostics, []);
});

test('SAP-only wrapper and corresponding library theme compose their distinct tokens', () => {
    const report = sourceFixture({
        'packages/styles/src/thing.scss': '.thing { color: var(--fdTheme); background: var(--sapKnown); }',
        'packages/styles/src/theming/sap_belize.scss': ':root { --fdTheme: red; --sapKnown: red; }',
        'packages/styles/theming/sap_belize.scss': ':root { --sapKnown: blue; }'
    });
    assert.deepEqual(report.diagnostics, []);
});

test('an existing report is preserved and cannot produce a successful exit', () => {
    const parent = process.env.CSS_EVIDENCE_DIR || tmpdir();
    mkdirSync(parent, { recursive: true });
    const root = mkdtempSync(join(parent, 'css-report-collision-'));
    for (const name of ['styles', 'cx', 'common-css']) {
        const directory = join(root, 'dist/packages', name, 'dist');
        mkdirSync(directory, { recursive: true });
        writeFileSync(join(directory, 'control.css'), '.control { color: red; }');
    }
    const report = join(root, 'accepted-report.json');
    writeFileSync(report, 'immutable accepted evidence');
    const result = spawnSync(
        process.execPath,
        [fileURLToPath(new URL('../validate-css.mjs', import.meta.url)), '--mode', 'artifacts', '--report', report],
        { cwd: root, encoding: 'utf8' }
    );
    assert.ifError(result.error);
    assert.notEqual(result.status, 0, 'failure to write the required report must block the gate');
    assert.equal(readFileSync(report, 'utf8'), 'immutable accepted evidence');
});

test('BEM block and element modifiers retain their base custom properties', () => {
    assert.deepEqual(inspect('.fd-bar { --offset: 1px; } .fd-bar--floating-footer { left: var(--offset); }'), []);
    assert.deepEqual(
        inspect('.fd-popover__body { --arrow: 1px; } .fd-popover__body--left::before { left: var(--arrow); }'),
        []
    );
});

test('BEM modifier inheritance does not admit sibling elements or inactive states', () => {
    for (const css of [
        '.fd-a__one { --x: red; } .fd-a__two { color: var(--x); }',
        '.fd-a:hover { --x: red; } .fd-a--emphasized { color: var(--x); }'
    ])
        assert.ok(inspect(css).some((item) => item[2] === 'undefined-variable'));
});

const inherited = [
    ['.fd-notification-group__growing-item-title', 'font-family', '--fdNotification_Growing_Item_Title_Font_Family'],
    ['.fd-notification-group__growing-item-title', 'font-size', '--fdNotification_Growing_Item_Title_Font_Size'],
    ['.fd-notification-group__growing-item-title', 'font-weight', '--fdNotification_Growing_Item_Title_Font_Weight'],
    ['.fd-notification-group__header-title', 'font-size', '--fdNotification_Group_Header_Title_Font_Size'],
    ['.fd-notification-group__header-title', 'font-weight', '--fdNotification_Group_Header_Title_Font_Weight']
];

test('the five accepted HC notification hooks retain inherited defaults', () => {
    for (const theme of ['sap_fiori_3_hcb', 'sap_fiori_3_hcw', 'sap_horizon_hcb', 'sap_horizon_hcw'])
        for (const [selector, property, name] of inherited)
            assert.deepEqual(inspect(selector + ' { ' + property + ': var(' + name + '); }', theme), []);
});

test('inherited HC exceptions require the exact theme, file, selector and font property', () => {
    const [selector, property, name] = inherited[0];
    for (const [css, theme, file] of [
        [selector + ' { ' + property + ': var(' + name + '); }', 'sap_horizon'],
        ['.unrelated { ' + property + ': var(' + name + '); }', 'sap_horizon_hcb'],
        [selector + ' { color: var(' + name + '); }', 'sap_horizon_hcb'],
        [
            selector + ' { ' + property + ': var(' + name + '); }',
            'sap_horizon_hcb',
            'packages/styles/src/unrelated.scss'
        ]
    ])
        assert.ok(inspect(css, theme, file).some((item) => item[2] === 'undefined-variable'));
});
