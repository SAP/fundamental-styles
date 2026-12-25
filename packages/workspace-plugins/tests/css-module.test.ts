// @vitest-environment node
import { expect, it } from 'vitest';
import { runInNewContext } from 'node:vm';
import { createCssModule } from '../src/executors/build/css-module';

const slash = String.fromCharCode(92);
const tick = String.fromCharCode(96);
const cases = [
    ['plain CSS', '.x { color: red; }'],
    ['escaped quotes', '.x { content: "' + slash + '"' + '"; }'],
    ['CSS hexadecimal escapes', '.icon::before { content: "' + slash + 'e001"; }'],
    ['literal backticks', '.x { content: "' + tick + '"; }'],
    ['literal interpolation syntax', '.x { content: "$' + '{mustStayLiteral}"; }'],
    ['multiline CSS', ['.x {', 'color: red;', '}'].join(String.fromCharCode(10))],
    ['empty CSS', '']
];
for (const [name, css] of cases) {
    it('CSS module preserves ' + name, () => {
        const source = createCssModule(css)
            .replace(/^export default /, '')
            .replace(/;$/, '');
        const exported = runInNewContext('(' + source + ')') as { cssSource: string };
        expect(exported.cssSource).toBe(css);
    });
}
