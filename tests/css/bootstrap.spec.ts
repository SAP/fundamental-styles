import { test, expect } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };
import { capturePreparation, openFixture, recordBeforeBootstrap, settleRendering } from './harness';
import { verifyPreparedFixture } from './fixture-preparation';

test.beforeEach(async ({ page }) => {
    await recordBeforeBootstrap(page);
});

const button = fixtures.find((fixture) => fixture.exportName === 'Styles');
if (!button) throw new Error('Missing button styles fixture in inventory');
const themes = [
    'sap_fiori_3',
    'sap_fiori_3_dark',
    'sap_fiori_3_hcb',
    'sap_fiori_3_hcw',
    'sap_horizon',
    'sap_horizon_dark',
    'sap_horizon_hcb',
    'sap_horizon_hcw'
];

for (const theme of themes) {
    test('css-validation bootstrap ' + theme, async ({ page }, testInfo) => {
        await openFixture(page, button, theme);
        const observation = await capturePreparation(page, button, testInfo);
        expect(observation.display).toBe('inline-flex');
        expect(observation.rect.width).toBeGreaterThan(20);
        expect(observation.rect.height).toBeGreaterThan(20);
        expect(observation.resources.some((resource) => resource.includes('/assets/' + theme + '-'))).toBe(true);
        expect(observation.fonts.some((font) => font.family.includes('72') && font.status === 'loaded')).toBe(true);
        expect(observation.violations).toEqual([]);
    });
}

test('css-validation isolated blocked-attribute and CSSOM controls', async ({ page }, testInfo) => {
    await openFixture(page, button);
    expect(await page.evaluate(() => window.cssHarnessViolations)).toEqual([]);
    const control = await page.evaluate(() => {
        const element = document.createElement('div');
        element.id = 'css-harness-blocked-attribute';
        element.textContent = 'Isolated policy control';
        document.body.append(element);
        element.setAttribute('style', 'visibility: hidden');
        const blockedVisibility = getComputedStyle(element).visibility;
        const original = getComputedStyle(element).color;
        element.style.setProperty('color', 'rgb(7, 11, 13)');
        const cssomColor = getComputedStyle(element).color;
        element.style.removeProperty('color');
        const restored = getComputedStyle(element).color;
        element.remove();
        return { blockedVisibility, original, cssomColor, restored };
    });
    await expect.poll(() => page.evaluate(() => window.cssHarnessViolations.length)).toBeGreaterThan(0);
    const expectedControlViolations = await page.evaluate(() => window.cssHarnessViolations);
    await testInfo.attach('isolated-control', {
        body: JSON.stringify({ control, expectedControlViolations }),
        contentType: 'application/json'
    });
    expect(control.blockedVisibility).toBe('visible');
    expect(control.cssomColor).toBe('rgb(7, 11, 13)');
    expect(control.restored).toBe(control.original);
    expect(expectedControlViolations.every((violation) => violation.directive === 'style-src-attr')).toBe(true);
});

test('css-validation native active and pseudo-element observation', async ({ page }, testInfo) => {
    const icons = fixtures.find((fixture) => fixture.exportName === 'IconAndText');
    if (!icons) throw new Error('Missing icon and text fixture in inventory');
    await openFixture(page, icons);
    const target = page.locator('#storybook-root .fd-button').first();
    const rect = await target.boundingBox();
    if (!rect) throw new Error('Pointer target has no bounding box');
    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await page.mouse.down();
    try {
        expect(await target.evaluate((element) => element.matches(':active'))).toBe(true);
        await capturePreparation(page, icons, testInfo);
        const pseudo = await page
            .locator('#storybook-root [class*="sap-icon--"]')
            .first()
            .evaluate((element) => ({
                content: getComputedStyle(element, '::before').content,
                font: getComputedStyle(element, '::before').fontFamily
            }));
        expect(pseudo.content).not.toBe('none');
        expect(pseudo.content).not.toBe('normal');
        expect(pseudo.font).toContain('SAP-icons');
        await testInfo.attach('pseudo-element', { body: JSON.stringify(pseudo), contentType: 'application/json' });
    } finally {
        await page.mouse.up();
    }
    await settleRendering(page);
    expect(await page.evaluate(() => window.cssHarnessViolations)).toEqual([]);
});

for (const fixture of fixtures) {
    test('css-validation fixture preparation ' + fixture.id, async ({ page }, testInfo) => {
        await openFixture(page, fixture);
        await verifyPreparedFixture(page, fixture, testInfo);
        const observation = await capturePreparation(page, fixture, testInfo);
        expect(observation.rect.width).toBeGreaterThan(0);
        expect(observation.rect.height).toBeGreaterThan(0);
        expect(observation.violations, 'Fixture CSP preparation failure; this is not component RED.').toEqual([]);
    });
}
