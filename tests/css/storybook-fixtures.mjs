import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const sha256 = (value) => createHash('sha256').update(value).digest('hex');

export function cssValidationFixtures() {
    const fixtures = JSON.parse(readFileSync(resolve('tests/css/fixtures.json'), 'utf8'));
    const replacements = new Map();
    const mapping = [];
    for (const fixture of fixtures) {
        if (!fixture.preparedExample) continue;
        const original = readFileSync(resolve(fixture.example));
        const prepared = readFileSync(resolve(fixture.preparedExample), 'utf8');
        if (sha256(original) !== fixture.exampleSha256 || sha256(prepared) !== fixture.preparedSha256) {
            throw new Error('Fixture identity changed: ' + fixture.id);
        }
        if (/\sstyle\s*=/.test(prepared)) throw new Error('Serialized style in prepared fixture: ' + fixture.id);
        replacements.set(resolve(fixture.example) + '?raw', prepared);
        mapping.push(fixture);
    }
    const angles = JSON.parse(readFileSync(resolve('tests/css/clock-inputs.json'), 'utf8'));
    const runtime = [
        'const angles = ' + JSON.stringify(angles) + ';',
        'function applyClockInputs() {',
        "    const clock = document.querySelector('#storybook-root .css-fixture__clock');",
        "    if (!clock || clock.hasAttribute('data-css-clock-ready')) return;",
        "    const items = clock.querySelectorAll('.css-fixture__clock-item');",
        "    if (items.length !== angles.length) throw new Error('Unexpected clock fixture item count');",
        "    items.forEach((item, index) => item.style.setProperty('--deg', angles[index]));",
        "    clock.setAttribute('data-css-clock-ready', 'true');",
        '}',
        'new MutationObserver(applyClockInputs).observe(document.documentElement, { childList: true, subtree: true });',
        'applyClockInputs();'
    ].join('\n');
    return {
        name: 'css-validation-explicit-fixtures',
        enforce: 'pre',
        load(id) {
            const prepared = replacements.get(id);
            if (prepared !== undefined) return 'export default ' + JSON.stringify(prepared) + ';';
        },
        transformIndexHtml() {
            return [
                { tag: 'link', attrs: { rel: 'stylesheet', href: './css-harness/fixtures.css' }, injectTo: 'head' },
                { tag: 'script', attrs: { src: './css-harness/clock.js', defer: true }, injectTo: 'head' }
            ];
        },
        generateBundle() {
            for (const [fileName, source] of [
                ['fixtures.css', readFileSync(resolve('tests/css/fixtures.css'), 'utf8')],
                ['clock.js', runtime],
                ['mapping.json', JSON.stringify(mapping, null, 2)]
            ]) {
                this.emitFile({ type: 'asset', fileName: 'css-harness/' + fileName, source });
            }
        }
    };
}
