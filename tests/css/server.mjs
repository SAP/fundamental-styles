import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import httpServer from 'http-server';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const tileStory = 'packages/styles/stories/Components/generic-tile/generic-tile.stories.js';
const tileSource = await readFile(tileStory, 'utf8');
const tileGap = '.fddocs-container { gap: 2rem; }';
if (
    createHash('sha256').update(tileSource).digest('hex') !==
        'dbc7365e163bf204e4c1f49278de6ade417418f23ab3955e06d4bb1f5aea67dc' ||
    !tileSource.includes('<style>' + tileGap + '</style>')
) {
    throw new Error('Re-verify the tile demonstration decorator before authorizing its stylesheet.');
}

const root = resolve('storybook-static');
const iframe = await readFile(join(root, 'iframe.html'), 'utf8');
const styleSources = [...iframe.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((match) => ({
    source: 'iframe.html',
    css: match[1]
}));
styleSources.push({ source: tileStory + ':19 (fixed demonstration gap)', css: tileGap });
const themes = (await readdir(join(root, 'assets'))).filter((name) =>
    /^sap_(?:horizon|fiori_3)(?:_[a-z]+)*-[\w-]+\.js$/.test(name)
);
for (const theme of themes) {
    const { default: css } = await import(pathToFileURL(join(root, 'assets', theme)).href);
    if (typeof css !== 'string') throw new Error('Expected a built theme stylesheet: ' + theme);
    styleSources.push({
        source: theme,
        css: css.replaceAll(pathToFileURL(root + '/').href, 'http://127.0.0.1:6007/')
    });
}
// WebKit screenshots synchronize animations with this exact empty rule in
// Playwright's utility world, even when animations and caret are preserved.
const playwrightPackage = require.resolve('playwright-core/package.json');
const playwright = JSON.parse(await readFile(playwrightPackage, 'utf8'));
const screenshotSource = await readFile(resolve(playwrightPackage, '../lib/coreBundle.js'), 'utf8');
if (playwright.version !== '1.62.1' || !screenshotSource.includes('style.textContent = "body {}";')) {
    throw new Error('Re-verify Playwright screenshot stylesheet ownership before authorizing it.');
}
styleSources.push({
    source: 'playwright-core@1.62.1/src/server/screenshotter.ts:inPagePrepareForScreenshots',
    css: 'body {}'
});
const authorized = styleSources.map(({ source, css }) => ({
    source,
    hash: "'sha256-" + createHash('sha256').update(css).digest('base64') + "'"
}));
const policy =
    "style-src 'self'; style-src-elem 'self' " +
    authorized.map(({ hash }) => hash).join(' ') +
    "; style-src-attr 'none'";
const server = httpServer.createServer({
    root,
    cache: -1,
    showDir: 'false',
    autoIndex: 'false',
    headers: { 'Content-Security-Policy': policy }
});
server.listen(6007, '127.0.0.1', () => console.log(JSON.stringify({ root, policy, authorized })));
