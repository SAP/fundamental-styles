import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';

const cli = resolve('scripts/validate-css.mjs');
function fixture(t, css = '.ok { color: red; }') {
    const root = mkdtempSync(join(process.env.CSS_EVIDENCE_DIR || tmpdir(), 'css-contract-'));
    if (!process.env.CSS_EVIDENCE_DIR) t.after(() => rmSync(root, { recursive: true, force: true }));
    const put = (name, value) => {
        const file = join(root, name);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, value);
    };
    for (const pkg of ['styles', 'cx', 'common-css']) {
        put('packages/' + pkg + '/src/entry.scss', css);
        put('dist/packages/' + pkg + '/dist/entry.css', css);
        put(
            'dist/packages/' + pkg + '/dist/js/entry.mjs',
            'export default { cssSource: ' + JSON.stringify(css) + ' };'
        );
    }
    put('packages/styles/src/theming/sap_horizon.scss', ':root { --test: red; }');
    put('packages/styles/theming/sap_horizon.scss', ':root { --test: red; }');
    put('dist/packages/styles/dist/theming/sap_horizon.css', ':root { --test: red; }');
    put(
        'dist/packages/styles/dist/js/theming/sap_horizon.mjs',
        'export default { cssSource: ":root { --test: red; }" };'
    );
    return { root, put };
}
function run(workspace, mode = 'artifacts') {
    const report = join(workspace.root, mode + '-report.json');
    const result = spawnSync(process.execPath, [cli, '--mode', mode, '--report', report], {
        cwd: workspace.root,
        encoding: 'utf8',
        env: process.env
    });
    assert.equal(result.error, undefined, 'CLI starts successfully');
    assert.ok(result.status !== null, 'CLI completes without a signal');
    return { ...result, report: JSON.parse(readFileSync(report, 'utf8')) };
}

test('valid CSS and static CSS modules pass across all package roots', (t) => {
    assert.equal(run(fixture(t)).status, 0);
});
test('strict parsing rejects malformed var() in CSS', (t) => {
    assert.equal(run(fixture(t, '.x { color: var(true, red); }')).status, 1);
});
test('strict parsing also rejects malformed var() inside an mjs cssSource export', (t) => {
    const workspace = fixture(t);
    workspace.put(
        'dist/packages/styles/dist/js/entry.mjs',
        'export default { cssSource: ".x { color: var(true, red); }" };'
    );
    const result = run(workspace);
    assert.equal(result.status, 1);
    assert.ok(result.report.diagnostics.some((item) => item.file.endsWith('js/entry.mjs')));
});
test('CSS modules are parsed rather than executed', (t) => {
    const workspace = fixture(t);
    workspace.put(
        'dist/packages/styles/dist/js/entry.mjs',
        'throw new Error("must not execute"); export default { cssSource: getCss() };'
    );
    assert.equal(run(workspace).status, 1);
});
test('invalid JavaScript syntax in a CSS module fails validation', (t) => {
    const workspace = fixture(t);
    workspace.put('dist/packages/styles/dist/js/entry.mjs', 'export default { cssSource:');
    assert.equal(run(workspace).status, 1);
});
test('duplicate cssSource properties cannot hide malformed CSS', (t) => {
    const workspace = fixture(t);
    workspace.put(
        'dist/packages/styles/dist/js/entry.mjs',
        'export default { cssSource: ".ok { color: red; }", cssSource: ".x { color: var(true, red); }" };'
    );
    assert.equal(run(workspace).status, 1);
});
test('spread properties cannot override a checked cssSource value', (t) => {
    const workspace = fixture(t);
    workspace.put(
        'dist/packages/styles/dist/js/entry.mjs',
        'export default { cssSource: ".ok { color: red; }", ...{cssSource: ".x { color: var(true, red); }"} };'
    );
    assert.equal(run(workspace).status, 1);
});
test('missing expected CSS modules fail output reconciliation', (t) => {
    const workspace = fixture(t);
    rmSync(join(workspace.root, 'dist/packages/styles/dist/js/entry.mjs'));
    assert.equal(run(workspace).status, 1);
});
test('global Sass functions in custom-property values are rejected', (t) => {
    assert.equal(run(fixture(t, '.x { --color: darken(red, 10%); }')).status, 1);
});
test('Sass text inside comments, strings and URLs remains literal content', (t) => {
    assert.equal(
        run(fixture(t, '/* darken(red, 10%) */ .x { content: "map.get($values, key)"; --asset: url("$icon.svg"); }'))
            .status,
        0
    );
});
test('qualified Sass functions and interpolation in values are rejected', (t) => {
    assert.equal(run(fixture(t, '.x { --layer: map.get($levels, "top"); }')).status, 1);
});
test('raw Sass produces one diagnostic per declaration', (t) => {
    const result = run(fixture(t, '.x { --layer: map.get($levels, "top"); }'));
    const diagnostics = result.report.diagnostics.filter(
        (item) => item.code === 'literal-sass' && item.file.endsWith('styles/dist/entry.css')
    );
    assert.equal(diagnostics.length, 1);
});
test('source CSS diagnostics identify compiled lines rather than Sass source lines', (t) => {
    const result = run(fixture(t, '.x { --layer: map.get($levels, "top"); }'), 'source');
    assert.equal(result.status, 1);
    const diagnostic = result.report.diagnostics.find((item) => item.code === 'literal-sass');
    assert.equal(diagnostic.location, 'compiled CSS');
    assert.match(result.stderr, /entry.scss \(compiled line \d+\)/);
});
test('missing expected CSS outputs fail reconciliation', (t) => {
    const workspace = fixture(t);
    rmSync(join(workspace.root, 'dist/packages/cx/dist/entry.css'));
    assert.equal(run(workspace).status, 1);
});
test('missing package output roots fail validation', (t) => {
    const workspace = fixture(t);
    rmSync(join(workspace.root, 'dist/packages/common-css/dist'), { recursive: true });
    assert.equal(run(workspace).status, 1);
});
test('source mode discovers and compiles nested entries', (t) => {
    const workspace = fixture(t);
    workspace.put('packages/styles/src/btp/avatar.scss', '.avatar { color: red; }');
    const result = run(workspace, 'source');
    assert.equal(result.status, 0);
    assert.ok(result.report.files.some((item) => item.path.endsWith('btp/avatar.scss')));
});
