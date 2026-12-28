import { transform } from 'lightningcss';
import postcss from 'postcss';
import valueParser from 'postcss-value-parser';
import { parse } from 'acorn';

const sassFunctions =
    /^(?:(?:map|math|list|meta|string|color)\.|darken$|lighten$|adjust-hue$|adjust-color$|scale-color$|change-color$|opacify$|transparentize$|fade-in$|fade-out$)/i;

export function inspectCss(css, filename) {
    const diagnostics = [];
    try {
        const result = transform({ filename, code: Buffer.from(css), minify: true, errorRecovery: false });
        for (const warning of result.warnings || [])
            diagnostics.push({ code: 'css-warning', message: warning.message, line: warning.loc?.line || 1 });
    } catch (error) {
        diagnostics.push({ code: 'strict-css', message: error.message, line: error.loc?.line || 1 });
    }
    try {
        postcss.parse(css, { from: filename }).walkDecls((declaration) => {
            let reported = false;
            valueParser(declaration.value).walk((node) => {
                if (reported) return false;
                if (node.type === 'function' && node.value.toLowerCase() === 'url') return false;
                if (
                    (node.type === 'function' && sassFunctions.test(node.value.replaceAll('_', '-'))) ||
                    (node.type === 'word' && /\$[-\w]+|#\{/.test(node.value))
                ) {
                    diagnostics.push({
                        code: 'literal-sass',
                        message: 'Unresolved Sass in ' + declaration.prop + ': ' + declaration.value,
                        line: declaration.source?.start?.line || 1
                    });
                    reported = true;
                    return false;
                }
            });
        });
    } catch (error) {
        diagnostics.push({ code: 'css-parse', message: error.reason || error.message, line: error.line || 1 });
    }
    return diagnostics;
}

export function extractModuleCss(source) {
    const program = parse(source, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
    const declaration = program.body.find((node) => node.type === 'ExportDefaultDeclaration')?.declaration;
    if (
        declaration?.type !== 'ObjectExpression' ||
        declaration.properties.some(
            (node) => node.type !== 'Property' || (node.computed && node.key.type !== 'Literal')
        )
    )
        throw new Error('CSS modules require an object with statically known properties');
    const properties = declaration.properties.filter((node) => (node.key.name || node.key.value) === 'cssSource');
    if (properties.length !== 1) throw new Error('CSS modules require exactly one cssSource property');
    const value = properties[0].value;
    if (value?.type === 'Literal' && typeof value.value === 'string') return value.value;
    if (
        value?.type === 'TemplateLiteral' &&
        !value.expressions.length &&
        value.quasis.every((part) => part.value.cooked !== null)
    )
        return value.quasis.map((part) => part.value.cooked).join('');
    throw new Error("Expected a static string in the default export's cssSource property");
}
