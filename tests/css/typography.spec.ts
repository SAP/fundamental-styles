import { test, expect, type Page, type Locator } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };
import { openFixture, recordBeforeBootstrap, settleRendering } from './harness';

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
type Surface = { name: string; exportName: string; selector: string; family: string; size: string; weight?: string };
const surfaces: Surface[] = [
    {
        name: 'details',
        exportName: 'DetailsView',
        selector: '.fd-message-view__details-title',
        family: '--sapFontHeaderFamily',
        size: '--sapFontHeader5Size'
    },
    {
        name: 'list',
        exportName: 'CozyMessagePopover',
        selector: '.fd-list--message-view .fd-list__title',
        family: '--sapFontHeaderFamily',
        size: '--fdList_Message_View_Title_Size'
    },
    {
        name: 'notification',
        exportName: 'NotificationGroup',
        selector: '.fd-notification-group__growing-item-title',
        family: '--fdNotification_Growing_Item_Title_Font_Family',
        size: '--fdNotification_Growing_Item_Title_Font_Size',
        weight: '--fdNotification_Growing_Item_Title_Font_Weight'
    },
    {
        name: 'object',
        exportName: 'Standard',
        selector: '.fd-object-list__object-identifier .fd-object-identifier__title',
        family: '--sapFontFamily',
        size: '--fdObject_List_Title_Font_Size'
    }
];
const notificationHeader: Surface = {
    name: 'notification-header',
    exportName: 'NotificationGroup',
    selector: '.fd-notification-group__header-title',
    family: '--sapFontHeaderFamily',
    size: '--fdNotification_Group_Header_Title_Font_Size',
    weight: '--fdNotification_Group_Header_Title_Font_Weight'
};
function highContrast(theme: string) {
    return /_hc[bw]$/.test(theme);
}
function fixture(surface: (typeof surfaces)[number]) {
    const entry = fixtures.find(
        (item) => item.exportName === surface.exportName && (surface.name !== 'object' || item.findings.includes('F13'))
    );
    if (!entry) throw new Error('Missing F13 surface fixture: ' + surface.name);
    return entry;
}
test.beforeEach(async ({ page }) => recordBeforeBootstrap(page));
test.afterEach(async ({ page }, info) => {
    if (!page.url().includes('/iframe.html')) return;
    await info.attach('settled-surface', {
        body: await page.screenshot({ caret: 'initial' }),
        contentType: 'image/png'
    });
    await settleRendering(page);
    expect(await page.evaluate(() => window.cssHarnessViolations), 'zero attributable CSP violations').toEqual([]);
});
async function observe(page: Page, surface: Surface, theme: string) {
    const target = page.locator('#storybook-root ' + surface.selector).first();
    await expect(target).toBeVisible();
    await target.scrollIntoViewIfNeeded();
    return target.evaluate(
        (element, args) => {
            const style = getComputedStyle(element);
            const probe = document.createElement('span');
            probe.style.setProperty('font-family', 'var(' + args.oracleFamily + ')');
            probe.style.setProperty('font-size', 'var(' + args.oracleSize + ')');
            element.append(probe);
            const oracle = getComputedStyle(probe);
            const value = {
                weight: style.fontWeight,
                family: style.fontFamily,
                size: style.fontSize,
                expectedFamily: oracle.fontFamily,
                expectedSize: oracle.fontSize,
                familyToken: style.getPropertyValue(args.family).trim(),
                sizeToken: style.getPropertyValue(args.size).trim(),
                weightToken: args.weight ? style.getPropertyValue(args.weight).trim() : '',
                parentWeight: element.parentElement ? getComputedStyle(element.parentElement).fontWeight : '',
                parentFamily: element.parentElement ? getComputedStyle(element.parentElement).fontFamily : '',
                parentSize: element.parentElement ? getComputedStyle(element.parentElement).fontSize : '',
                fonts: [...document.fonts].map((font) => ({ family: font.family, status: font.status })),
                stylesheets: [...document.styleSheets].map((sheet) => ({
                    href: sheet.href,
                    rules: sheet.cssRules.length
                })),
                rect: element.getBoundingClientRect().toJSON()
            };
            probe.remove();
            return value;
        },
        {
            ...surface,
            oracleFamily: highContrast(theme) && surface.name === 'notification' ? '--sapFontFamily' : surface.family,
            oracleSize: highContrast(theme) && surface.name.startsWith('notification') ? '--sapFontSize' : surface.size
        }
    );
}
function assertTypography(value: Awaited<ReturnType<typeof observe>>, surface: Surface, theme: string) {
    const inherited = highContrast(theme) && surface.name.startsWith('notification');
    const weight =
        surface.name === 'notification-header'
            ? !highContrast(theme) && theme.startsWith('sap_fiori_3')
                ? '700'
                : '400'
            : theme.startsWith('sap_horizon') &&
                (surface.name === 'object' || (surface.name === 'notification' && !inherited))
              ? '700'
              : '400';
    expect(value.weight).toBe(weight);
    if (inherited && surface.name === 'notification') expect(value.familyToken).toBe('');
    if (!inherited || surface.name === 'notification-header') expect(value.familyToken).not.toBe('');
    if (inherited) {
        expect(value.sizeToken).toBe('');
        expect(value.weightToken).toBe('');
        expect(value.parentWeight).toBe('400');
        expect(value.weight).toBe(value.parentWeight);
        expect(value.size).toBe(value.parentSize);
        if (surface.name === 'notification') expect(value.family).toBe(value.parentFamily);
    } else {
        expect(value.sizeToken).not.toBe('');
        if (surface.weight) expect(value.weightToken).not.toBe('');
    }
    expect(value.family).toBe(value.expectedFamily);
    expect(value.size).toBe(value.expectedSize);
    expect(value.rect.width).toBeGreaterThan(0);
}
async function withProperty(target: Locator, property: string, value: string, check: () => Promise<void>) {
    const prior = await target.evaluate(
        (el, name) => ({
            value: (el as HTMLElement).style.getPropertyValue(name),
            priority: (el as HTMLElement).style.getPropertyPriority(name),
            cssText: (el as HTMLElement).style.cssText
        }),
        property
    );
    await target.evaluate((el, args) => (el as HTMLElement).style.setProperty(args.property, args.value), {
        property,
        value
    });
    try {
        await check();
    } finally {
        await target.evaluate(
            (el, args) => {
                const style = (el as HTMLElement).style;
                if (args.prior.value) style.setProperty(args.property, args.prior.value, args.prior.priority);
                else style.removeProperty(args.property);
            },
            { property, prior }
        );
    }
    expect(await target.evaluate((el) => (el as HTMLElement).style.cssText)).toBe(prior.cssText);
}
async function open(page: Page, surface: (typeof surfaces)[number], theme: string) {
    await openFixture(page, fixture(surface), theme);
    const resources = await page.evaluate(() => performance.getEntriesByType('resource').map((item) => item.name));
    expect(
        resources.some((name) => name.includes('/assets/' + theme + '-')),
        'concrete theme CSS loaded'
    ).toBe(true);
    return resources;
}
for (const theme of themes)
    for (const surface of surfaces) {
        test('css-validation F13 typography ' + surface.name + ' ' + theme, async ({ page }, info) => {
            const resources = await open(page, surface, theme);
            const initial = await observe(page, surface, theme);
            const headerInitial =
                surface.name === 'notification' ? await observe(page, notificationHeader, theme) : undefined;
            await settleRendering(page);
            const settled = await observe(page, surface, theme);
            for (const value of [initial, settled]) assertTypography(value, surface, theme);
            const controls = [];
            if (surface.name === 'object') expect(settled.parentWeight).toBe('400');
            const headerSettled =
                surface.name === 'notification' ? await observe(page, notificationHeader, theme) : undefined;
            if (surface.name === 'notification') {
                for (const value of [headerInitial!, headerSettled!])
                    assertTypography(value, notificationHeader, theme);
                expect(
                    await page
                        .locator('.css-fixture__notification-group')
                        .evaluate((el) => getComputedStyle(el).marginBottom)
                ).toBe('1300px');
                const unread = page.locator('.fd-notification__title--unread').first();
                await expect(unread).toBeVisible();
                expect(await unread.evaluate((el) => getComputedStyle(el).fontWeight)).toBe('700');
            }
            const target = page.locator('#storybook-root ' + surface.selector).first();
            await withProperty(target, surface.size, '23px', async () => {
                const value = await observe(page, surface, theme);
                expect(value.size).toBe('23px');
                controls.push({ control: 'size-hook', value });
            });
            expect((await observe(page, surface, theme)).size).toBe(settled.size);
            if (surface.name === 'object' || (surface.name === 'notification' && highContrast(theme))) {
                await withProperty(target.locator('..'), 'font-weight', '700', async () => {
                    const value = await observe(page, surface, theme);
                    expect(value.parentWeight).toBe('700');
                    expect(value.weight).toBe(
                        surface.name === 'notification' ? '700' : theme.startsWith('sap_horizon') ? '900' : '400'
                    );
                    controls.push({ control: 'parent-weight', value });
                });
                expect((await observe(page, surface, theme)).weight).toBe(settled.weight);
            }
            if (surface.name === 'notification' && highContrast(theme)) {
                await withProperty(target, surface.family, 'monospace', async () => {
                    const value = await observe(page, surface, theme);
                    expect(value.family).toBe('monospace');
                    controls.push({ control: 'family-hook', value });
                });
                expect((await observe(page, surface, theme)).family).toBe(settled.family);
                for (const entry of [surface, notificationHeader]) {
                    const heading = page.locator('#storybook-root ' + entry.selector).first();
                    await withProperty(heading, entry.weight!, '600', async () => {
                        const value = await observe(page, entry, theme);
                        expect(value.weight).toBe('600');
                        controls.push({ control: entry.name + '-weight-hook', value });
                    });
                    assertTypography(await observe(page, entry, theme), entry, theme);
                }
                const header = page.locator('#storybook-root ' + notificationHeader.selector).first();
                await withProperty(header, notificationHeader.size, '23px', async () => {
                    expect((await observe(page, notificationHeader, theme)).size).toBe('23px');
                });
                assertTypography(await observe(page, notificationHeader, theme), notificationHeader, theme);
            }
            await info.attach('typography', {
                body: JSON.stringify({
                    theme,
                    surface,
                    resources,
                    initial,
                    settled,
                    headerInitial,
                    headerSettled,
                    controls
                }),
                contentType: 'application/json'
            });
        });
    }
for (const wrapper of ['sap_fiori_3_light_dark', 'sap_fiori_3_set', 'sap_horizon_set'])
    for (const colorScheme of ['light', 'dark'] as const)
        for (const contrast of wrapper.endsWith('light_dark')
            ? (['no-preference'] as const)
            : (['no-preference', 'more'] as const)) {
            test(
                'css-validation F13 typography media ' + wrapper + ' ' + colorScheme + ' ' + contrast,
                async ({ page }, info) => {
                    await page.emulateMedia({ colorScheme, contrast });
                    const direct =
                        (wrapper.startsWith('sap_horizon') ? 'sap_horizon' : 'sap_fiori_3') +
                        (contrast === 'more'
                            ? colorScheme === 'light'
                                ? '_hcw'
                                : '_hcb'
                            : colorScheme === 'dark'
                              ? '_dark'
                              : '');
                    const observations = [];
                    for (const surface of surfaces) {
                        const directResources = await open(page, surface, direct);
                        const initial = await observe(page, surface, direct);
                        assertTypography(initial, surface, direct);
                        await settleRendering(page);
                        const expected = await observe(page, surface, direct);
                        assertTypography(expected, surface, direct);
                        const directHeader =
                            surface.name === 'notification'
                                ? await observe(page, notificationHeader, direct)
                                : undefined;
                        if (directHeader) assertTypography(directHeader, notificationHeader, direct);
                        const wrapperResources = await open(page, surface, wrapper);
                        const wrapperInitial = await observe(page, surface, direct);
                        assertTypography(wrapperInitial, surface, direct);
                        await settleRendering(page);
                        const actual = await observe(page, surface, direct);
                        assertTypography(actual, surface, direct);
                        const wrapperHeader =
                            surface.name === 'notification'
                                ? await observe(page, notificationHeader, direct)
                                : undefined;
                        if (wrapperHeader) assertTypography(wrapperHeader, notificationHeader, direct);
                        expect({ weight: actual.weight, family: actual.family, size: actual.size }).toEqual({
                            weight: expected.weight,
                            family: expected.family,
                            size: expected.size
                        });
                        observations.push({
                            surface,
                            direct,
                            wrapper,
                            colorScheme,
                            contrast,
                            directResources,
                            wrapperResources,
                            initial,
                            wrapperInitial,
                            expected,
                            actual,
                            directHeader,
                            wrapperHeader
                        });
                        expect(await page.evaluate(() => window.cssHarnessViolations)).toEqual([]);
                    }
                    await info.attach('typography-media', {
                        body: JSON.stringify(observations),
                        contentType: 'application/json'
                    });
                }
            );
        }
