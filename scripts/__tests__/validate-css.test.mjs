import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
// The repository's Vitest discovery also includes .test.mjs files.
const { test } = await import(process.env.VITEST ? 'vitest' : 'node:test');

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const executable = join(repo, 'scripts/validate-css.mjs');
const sourceRoots = ['packages/styles/src', 'packages/styles/theming', 'packages/cx/src', 'packages/common-css/src'];
const artifactRoots = ['dist/packages/styles/dist', 'dist/packages/cx/dist', 'dist/packages/common-css/dist'];
const good = ':root { --known: red; } .control { color: var(--known); }';
function put(root, file, text) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
}
function fixture(mode = 'artifacts') {
    const parent = process.env.CSS_EVIDENCE_DIR || tmpdir();
    mkdirSync(parent, { recursive: true });
    const root = mkdtempSync(join(parent, 'validator-case-'));
    for (const path of mode === 'source' ? sourceRoots : artifactRoots)
        put(root, path + '/control.' + (mode === 'source' ? 'scss' : 'css'), good);
    return root;
}
function run(root, mode = 'artifacts') {
    assert.ok(
        existsSync(executable),
        'SETUP: ANVIL must supply a runnable validator interface; absent command is not RED'
    );
    const report = join(root, 'report-' + Date.now() + '.json');
    const result = spawnSync(process.execPath, [executable, '--mode', mode, '--report', report], {
        cwd: root,
        encoding: 'utf8'
    });
    assert.ifError(result.error);
    assert.ok(existsSync(report), 'SETUP: command must produce a structured report');
    return { ...result, report: JSON.parse(readFileSync(report, 'utf8')), diagnostic: result.stdout + result.stderr };
}
function checkBad(name, css, diagnostic) {
    test(name, () => {
        const root = fixture();
        const path = artifactRoots[0] + '/case.css';
        put(root, path, css);
        const result = run(root);
        assert.equal(result.status, 1, result.diagnostic);
        assert.match(result.diagnostic, /case\.css:\d+/);
        assert.match(result.diagnostic, diagnostic);
    });
}
test('CONTROL valid artifact roots pass with a nonempty report', () => {
    const result = run(fixture());
    assert.equal(result.status, 0, result.diagnostic);
    assert.ok(
        Array.isArray(result.report.files) && result.report.files.length >= 3,
        'report.files inventories every inspected file'
    );
});
checkBad('reject var without dashed custom property', '.bad { color: var(token); }', /var|custom.property/i);
checkBad('reject boolean var argument', '.bad { --border: var(true, red); }', /var|custom.property/i);
checkBad('reject unknown pseudo-class warning', '.bad:active-title { color: red; }', /pseudo|warning/i);
checkBad('reject unsupported pseudo-element warning', '.bad::content { color: red; }', /pseudo|warning/i);
checkBad('reject literal Sass map call', '.bad { --z: map.get($levels, "top"); }', /sass|map\.get/i);
checkBad('reject undefined no-fallback reference', '.bad { color: var(--misspelled); }', /misspelled|undefined/i);
checkBad(
    'reject root alias to component-local variable',
    ':root { --alias: var(--local); } .button { --local: red; color: var(--alias, blue); }',
    /scope|alias|local/i
);
checkBad(
    'reject transitive root alias to component-local variable',
    ':root { --outer: var(--inner); --inner: var(--local); } .button { --local: red; color: var(--outer, blue); }',
    /scope|alias|local/i
);
checkBad(
    'reject root dependency cycle',
    ':root { --a: var(--b); --b: var(--a); } .button { color: var(--a, red); }',
    /cycle|cyclic/i
);
checkBad(
    'reject component priority cycle after alias relocation',
    '.button { --color: var(--priority, red); --priority: var(--split); --split: var(--color); color: var(--color); }',
    /cycle|cyclic/i
);
checkBad('reject unscoped runtime deg', '.unrelated { transform: rotate(var(--deg)); }', /deg|undefined/i);
for (const [name, value] of [
    [
        'nested fallback and optional consumer hook',
        '.good { color: var(--consumer, var(--other-consumer, rgb(1, 2, 3))); }'
    ],
    [
        'comments and strings containing Sass text',
        '/* map.get($levels, "top") */ .good::before { content: "map.get($levels, top)"; }'
    ],
    ['root alias with root-defined dependency', ':root { --a: var(--b); --b: red; } .good { color: var(--a); }'],
    ['initial alias permits consumer fallback', ':root { --split: initial; } .good { color: var(--split, red); }']
]) {
    test('CONTROL ' + name, () => {
        const root = fixture();
        put(root, artifactRoots[0] + '/case.css', value);
        const result = run(root);
        assert.equal(result.status, 0, result.diagnostic);
    });
}
test('CONTROL documented timepicker runtime input is scoped by file and selector', () => {
    const root = fixture();
    put(root, artifactRoots[0] + '/timepicker.css', '.fd-time-picker__item { transform: rotate(var(--deg)); }');
    const result = run(root);
    assert.equal(result.status, 0, result.diagnostic);
});
for (const state of ['missing', 'empty']) {
    test('reject ' + state + ' required artifact root', () => {
        const root = mkdtempSync(join(tmpdir(), 'css-root-' + state + '-'));
        for (const path of artifactRoots.slice(0, 2)) put(root, path + '/control.css', good);
        if (state === 'empty') mkdirSync(join(root, artifactRoots[2]), { recursive: true });
        const result = run(root);
        assert.equal(result.status, 1);
        assert.match(result.diagnostic, /common-css/);
        assert.match(result.diagnostic, /missing|empty|no CSS/i);
    });
}
test('source mode recursively discovers nested BTP and skips partial entries', () => {
    const root = fixture('source');
    put(root, sourceRoots[0] + '/btp/avatar.scss', '.nested { color: var(malformed); }');
    put(root, sourceRoots[0] + '/_partial.scss', '$unused: red;');
    const result = run(root, 'source');
    assert.equal(result.status, 1);
    assert.match(result.diagnostic, /btp[/\\]avatar/);
    assert.ok(result.report.files.some((entry) => String(entry.path).includes('btp/avatar')));
    assert.ok(result.report.files.every((entry) => !String(entry.path).endsWith('_partial.scss')));
});
test('imported media wrapper preserves branch token scope', () => {
    const root = fixture();
    put(
        root,
        artifactRoots[0] + '/theme.css',
        '@import "./light.css" (prefers-color-scheme: light); @import "./dark.css" (prefers-color-scheme: dark); .good { color: var(--branch); }'
    );
    put(root, artifactRoots[0] + '/light.css', ':root { --branch: red; }');
    put(root, artifactRoots[0] + '/dark.css', ':root { --unrelated: blue; }');
    const bad = run(root);
    assert.equal(bad.status, 1);
    assert.match(bad.diagnostic, /branch|dark|undefined/i);
    put(root, artifactRoots[0] + '/dark.css', ':root { --branch: blue; }');
    const valid = run(root);
    assert.equal(valid.status, 0, valid.diagnostic);
});
test('artifact validation is read-only even for malformed CSS', () => {
    const root = fixture();
    const path = artifactRoots[0] + '/bad.css';
    put(root, path, '.bad { color: var(invalid); }');
    const hash = () =>
        createHash('sha256')
            .update(readFileSync(join(root, path)))
            .digest('hex');
    const before = hash();
    assert.equal(run(root).status, 1);
    assert.equal(hash(), before);
});
