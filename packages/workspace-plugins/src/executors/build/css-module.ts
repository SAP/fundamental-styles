export function createCssModule(content: string): string {
    return 'export default { cssSource: ' + JSON.stringify(content) + ' };';
}
