import { expect, type Page, type TestInfo } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };

export type Fixture = (typeof fixtures)[number];
type Violation = { directive: string; blockedURI: string; sourceFile: string; line: number; sample: string };
declare global {
    interface Window {
        cssHarnessViolations: Violation[];
    }
}

export async function recordBeforeBootstrap(page: Page) {
    await page.addInitScript(() => {
        window.cssHarnessViolations = [];
        document.addEventListener('securitypolicyviolation', (event) => {
            window.cssHarnessViolations.push({
                directive: event.effectiveDirective,
                blockedURI: event.blockedURI,
                sourceFile: event.sourceFile,
                line: event.lineNumber,
                sample: event.sample
            });
        });
    });
}

export async function openFixture(page: Page, fixture: Fixture, theme = 'sap_horizon') {
    const response = await page.request.get('/index.json');
    expect(response.ok()).toBe(true);
    const index = await response.json();
    expect(index.entries[fixture.id]).toMatchObject({
        type: 'story',
        importPath: './' + fixture.story,
        exportName: fixture.exportName
    });
    const navigation = await page.goto(
        '/iframe.html?' +
            new URLSearchParams({
                id: fixture.id,
                viewMode: 'story',
                globals: 'styles-theme:' + theme + ';directionality:ltr;contentDensity:cozy'
            })
    );
    expect(navigation?.ok()).toBe(true);
    expect(navigation?.headers()['content-security-policy']).toContain("style-src-attr 'none'");
    await expect(page.locator('#storybook-root ' + fixture.selector).first()).toBeVisible();
    await expect
        .poll(() =>
            page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--sapTextColor').trim())
        )
        .not.toBe('');
    await page.evaluate(() => document.fonts.ready);
}

export async function capturePreparation(page: Page, fixture: Fixture, testInfo: TestInfo) {
    await testInfo.attach('fixture', { body: await page.screenshot({ caret: 'initial' }), contentType: 'image/png' });
    await settleRendering(page);
    const observation = await page
        .locator('#storybook-root ' + fixture.selector)
        .first()
        .evaluate((element) => {
            const style = getComputedStyle(element);
            const before = getComputedStyle(element, '::before');
            const after = getComputedStyle(element, '::after');
            const ancestors = [];
            for (let current: Element | null = element; current; current = current.parentElement) {
                ancestors.push({
                    tag: current.tagName,
                    classes: current.className,
                    position: getComputedStyle(current).position,
                    rect: current.getBoundingClientRect().toJSON(),
                    offsetParent: (current as HTMLElement).offsetParent?.className ?? null
                });
            }
            return {
                rect: element.getBoundingClientRect().toJSON(),
                display: style.display,
                font: style.font,
                color: style.color,
                background: style.backgroundColor,
                before: { content: before.content, width: before.width, height: before.height, color: before.color },
                after: { content: after.content, width: after.width, height: after.height, color: after.color },
                ancestors,
                fonts: [...document.fonts].map((font) => ({ family: font.family, status: font.status })),
                stylesheets: [...document.styleSheets].map((sheet) => ({
                    href: sheet.href,
                    rules: sheet.cssRules.length
                })),
                resources: performance.getEntriesByType('resource').map((resource) => resource.name),
                violations: window.cssHarnessViolations
            };
        });
    await testInfo.attach('preparation', {
        body: JSON.stringify({ fixture, browser: page.context().browser()?.version(), observation }, null, 2),
        contentType: 'application/json'
    });
    return observation;
}

export async function settleRendering(page: Page) {
    await page.evaluate(
        () =>
            new Promise<void>((resolve) => {
                requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 0)));
            })
    );
}
