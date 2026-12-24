import { test, expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };
import { capturePreparation, openFixture, recordBeforeBootstrap, settleRendering, type Fixture } from './harness';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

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
function fixture(exportName: string, finding: string) {
    const match = fixtures.find((entry) => entry.exportName === exportName && entry.findings.includes(finding));
    if (!match) throw new Error('Missing prepared fixture ' + finding + '/' + exportName);
    return match;
}
const lineSource = 'packages/styles/stories/Components/generic-tile/link-tile.example.html';
const lineTile: Fixture = {
    ...fixture('TileInActionMode', 'F04'),
    id: 'sap-design-components-generic-tiles--link-tile',
    exportName: 'LinkTile',
    name: 'Link tile',
    example: lineSource,
    exampleSha256: createHash('sha256').update(readFileSync(lineSource)).digest('hex'),
    selector: '.fd-tile--line.fd-tile--action',
    serializedStyleAttributes: 0,
    preparedExample: null,
    preparedSha256: null
};
test.beforeEach(async ({ page }) => {
    await recordBeforeBootstrap(page);
});
test.afterEach(async ({ page }, info) => {
    if (!page.url().includes('/iframe.html')) return;
    await info.attach('settled-rendering', {
        body: await page.screenshot({ caret: 'initial' }),
        contentType: 'image/png'
    });
    await settleRendering(page);
    const violations = await page.evaluate(() => window.cssHarnessViolations);
    await info.attach('csp', { body: JSON.stringify(violations), contentType: 'application/json' });
    expect(violations, 'SETUP: zero attributable violations through screenshots and cleanup').toEqual([]);
});
async function open(page: Page, entry: Fixture, theme: string) {
    await openFixture(page, entry, theme);
    await settleRendering(page);
    expect(await page.evaluate(() => window.cssHarnessViolations), 'SETUP: bootstrap CSP').toEqual([]);
    expect(
        await page.evaluate(
            (name) => performance.getEntriesByType('resource').some((r) => r.name.includes('/assets/' + name + '-')),
            theme
        ),
        'SETUP: concrete theme loaded'
    ).toBe(true);
}
async function expected(target: Locator, property: string, token: string) {
    return target.evaluate(
        (element, args) => {
            const value = getComputedStyle(element).getPropertyValue(args.token).trim();
            if (!value) throw new Error('SETUP: absent oracle token ' + args.token);
            const probe = document.createElement('span');
            probe.style.setProperty(args.property, 'var(' + args.token + ')');
            element.append(probe);
            const result = getComputedStyle(probe).getPropertyValue(args.property);
            probe.remove();
            return result;
        },
        { property, token }
    );
}
async function measuredDown(page: Page, target: Locator, info: TestInfo, hoverOff = false) {
    await target.scrollIntoViewIfNeeded();
    const rect = await target.boundingBox();
    expect(rect, 'SETUP: measured pointer target').not.toBeNull();
    if (!rect) throw new Error('No pointer target');
    expect(rect.width).toBeGreaterThan(1);
    expect(rect.height).toBeGreaterThan(1);
    await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
    expect(
        await target.evaluate((el) =>
            el.contains(
                document.elementFromPoint(
                    el.getBoundingClientRect().x + el.getBoundingClientRect().width / 2,
                    el.getBoundingClientRect().y + el.getBoundingClientRect().height / 2
                )
            )
        ),
        'SETUP: hit target'
    ).toBe(true);
    await page.mouse.down();
    if (hoverOff) await page.mouse.move(1, 1);
    const state = await target.evaluate((el) => ({
        active: el.matches(':active'),
        hover: el.matches(':hover'),
        rect: el.getBoundingClientRect().toJSON()
    }));
    await info.attach('native-pointer', { body: JSON.stringify(state), contentType: 'application/json' });
    expect(state.active, 'SETUP: actual native :active').toBe(true);
    if (hoverOff) expect(state.hover, 'SETUP: hover is off').toBe(false);
}
async function observed(target: Locator, info: TestInfo, label: string) {
    const result = await target.evaluate((el) => {
        const s = getComputedStyle(el),
            p = getComputedStyle(el, '::after');
        const ancestors = [];
        for (let node: Element | null = el; node; node = node.parentElement)
            ancestors.push({
                tag: node.tagName,
                classes: node.className,
                position: getComputedStyle(node).position,
                rect: node.getBoundingClientRect().toJSON(),
                offsetParent: (node as HTMLElement).offsetParent?.className ?? null
            });
        return {
            color: s.color,
            background: s.backgroundColor,
            border: s.borderTopColor,
            font: s.font,
            size: s.fontSize,
            zIndex: s.zIndex,
            margin: s.marginInlineEnd,
            after: { width: p.width, height: p.height, left: p.left, right: p.right, transform: p.transform },
            ancestors
        };
    });
    await info.attach(label, { body: JSON.stringify(result), contentType: 'application/json' });
    return result;
}

for (const theme of themes) {
    test('css-validation F01 header token ' + theme, async ({ page }, info) => {
        await open(page, fixture('Header', 'F01'), theme);
        const target = page.locator('#storybook-root .fd-bar__element').first();
        const want = await expected(target, 'color', '--sapPageHeader_TextColor');
        expect.soft((await observed(target, info, 'initial')).color).toBe(want);
        const bar = page.locator('#storybook-root .fd-bar--header');
        await bar.evaluate((el) =>
            (el as HTMLElement).style.setProperty('--sapPageHeader_TextColor', 'rgb(11, 37, 73)')
        );
        try {
            expect.soft((await observed(target, info, 'discriminating-token')).color).toBe('rgb(11, 37, 73)');
        } finally {
            await bar.evaluate((el) => (el as HTMLElement).style.removeProperty('--sapPageHeader_TextColor'));
        }
    });
    test('css-validation F07 floating footer numeric z-index ' + theme, async ({ page }, info) => {
        const entry = fixture('FloatingFooter', 'F07');
        await open(page, entry, theme);
        const target = page.locator('#storybook-root .fd-bar--floating-footer');
        expect.soft((await observed(target, info, 'footer')).zIndex).toBe('1000');
        await capturePreparation(page, entry, info);
    });
    for (const mode of ['is-active', 'pointer']) {
        test('css-validation F02 lime-magenta toggled ' + mode + ' ' + theme, async ({ page }, info) => {
            await open(page, fixture('IconAndText', 'F02'), theme);
            const target = page
                .locator('#storybook-root button[aria-label="Add to cart"]')
                .filter({ has: page.locator('i') })
                .nth(1);
            expect(await target.getAttribute('class')).toBe('fd-button');
            await target.evaluate((el) => {
                el.classList.add('fd-button--toggled');
                (el as HTMLElement).style.setProperty('--sapButton_Selected_BorderColor', 'lime');
                (el as HTMLElement).style.setProperty('--sapButton_Selected_Hover_BorderColor', 'magenta');
            });
            const before = await observed(target, info, 'toggled-before');
            expect(before.border, 'CONTROL: selected lime token applies').toBe('rgb(0, 255, 0)');
            try {
                if (mode === 'pointer') await measuredDown(page, target, info, true);
                else {
                    await page.mouse.move(1, 1);
                    await target.evaluate((el) => el.classList.add('is-active'));
                }
                expect
                    .soft(
                        (await observed(target, info, 'toggled-active')).border,
                        'F02 selected-hover magenta with hover off'
                    )
                    .toBe('rgb(255, 0, 255)');
                for (const property of ['--fdElementTextColor', '--fdElementIconColor']) {
                    const value = await target.evaluate(
                        (el, prop) => getComputedStyle(el).getPropertyValue(prop).trim(),
                        property
                    );
                    expect.soft(value, 'F02 inner declaration ' + property).not.toBe('');
                }
                expect
                    .soft(await target.locator('.fd-button__text').evaluate((el) => getComputedStyle(el).color))
                    .toBe(await expected(target, 'color', '--sapButton_Selected_TextColor'));
                expect
                    .soft(await target.locator('i').evaluate((el) => getComputedStyle(el).color))
                    .toBe(await expected(target, 'color', '--sapButton_Selected_TextColor'));
            } finally {
                await page.mouse.up();
                await target.evaluate((el) => {
                    el.classList.remove('fd-button--toggled', 'is-active');
                    for (const prop of ['--sapButton_Selected_BorderColor', '--sapButton_Selected_Hover_BorderColor'])
                        (el as HTMLElement).style.removeProperty(prop);
                });
                expect(await target.evaluate((el) => (el as HTMLElement).style.length)).toBe(0);
            }
        });
    }
    test('css-validation F05 more children active colors ' + theme, async ({ page }, info) => {
        await open(page, fixture('More', 'F05'), theme);
        const target = page.locator('#storybook-root .fd-grid-list__more');
        const children = target.locator('.fd-grid-list__more-title, .fd-grid-list__more-description');
        expect(await children.count()).toBe(2);
        const normal = await children.evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
        await target.evaluate((el) =>
            (el as HTMLElement).style.setProperty('--sapList_Active_TextColor', 'rgb(11, 37, 73)')
        );
        try {
            for (const mode of ['is-active', 'pointer']) {
                if (mode === 'pointer') await measuredDown(page, target, info);
                else await target.evaluate((el) => el.classList.add('is-active'));
                const colors = await children.evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
                await info.attach(mode, { body: JSON.stringify(colors), contentType: 'application/json' });
                expect.soft(colors, 'F05 actual descendant ' + mode).toEqual(['rgb(11, 37, 73)', 'rgb(11, 37, 73)']);
                await page.mouse.up();
                await target.evaluate((el) => el.classList.remove('is-active'));
            }
        } finally {
            await page.mouse.up();
            await target.evaluate((el) => {
                el.classList.remove('is-active');
                (el as HTMLElement).style.removeProperty('--sapList_Active_TextColor');
            });
        }
        expect(await children.evaluateAll((els) => els.map((el) => getComputedStyle(el).color))).toEqual(normal);
    });
    test('css-validation F08 group header color ' + theme, async ({ page }, info) => {
        await open(page, fixture('Group', 'F08'), theme);
        const target = page.locator('#storybook-root .fd-grid-list__group-header').first();
        expect
            .soft((await observed(target, info, 'initial')).color)
            .toBe(await expected(target, 'color', '--sapList_GroupHeaderTextColor'));
        await target.evaluate((el) =>
            (el as HTMLElement).style.setProperty('--sapList_GroupHeaderTextColor', 'rgb(11, 37, 73)')
        );
        try {
            expect.soft((await observed(target, info, 'discriminating-token')).color).toBe('rgb(11, 37, 73)');
        } finally {
            await target.evaluate((el) => (el as HTMLElement).style.removeProperty('--sapList_GroupHeaderTextColor'));
        }
    });
    test('css-validation F09 direct and nested title sizes ' + theme, async ({ page }, info) => {
        await open(page, fixture('Primary', 'F09'), theme);
        const target = page.locator('#storybook-root .fd-layout-panel__title');
        const value = await expected(target, 'font-size', '--sapGroup_Title_FontSize');
        expect.soft((await observed(target, info, 'direct')).size).toBe(value);
        expect.soft(await target.locator('h5').evaluate((el) => getComputedStyle(el).fontSize)).toBe(value);
        await target.evaluate((el) => (el as HTMLElement).style.setProperty('--sapGroup_Title_FontSize', '23px'));
        try {
            expect.soft(await target.evaluate((el) => getComputedStyle(el).fontSize)).toBe('23px');
            expect.soft(await target.locator('h5').evaluate((el) => getComputedStyle(el).fontSize)).toBe('23px');
        } finally {
            await target.evaluate((el) => (el as HTMLElement).style.removeProperty('--sapGroup_Title_FontSize'));
        }
    });
    if (theme === 'sap_horizon' || theme === 'sap_horizon_dark') {
        test('css-validation F10 large inverted family ' + theme, async ({ page }, info) => {
            await open(page, fixture('Inverted', 'F10'), theme);
            const target = page.locator('#storybook-root .fd-object-status--large').first();
            await observed(target, info, 'status');
            expect
                .soft(await target.evaluate((el) => getComputedStyle(el).fontFamily))
                .toBe(await expected(target, 'font-family', '--sapFontSemiboldFamily'));
        });
    }
    test('css-validation F12 default and explicit accent labels ' + theme, async ({ page }, info) => {
        await open(page, fixture('ColorFlavors', 'F12'), theme);
        const target = page.locator('#storybook-root .fd-info-label').nth(6);
        const explicit = await observed(target, info, 'explicit-accent');
        await target.evaluate((el) => el.classList.remove('fd-info-label--accent-color-7'));
        try {
            const actual = await observed(target, info, 'default');
            expect.soft(actual.color).toBe(explicit.color);
            expect.soft(actual.background).toBe(explicit.background);
        } finally {
            await target.evaluate((el) => el.classList.add('fd-info-label--accent-color-7'));
        }
    });
    test('css-validation F04 line tile direction geometry ' + theme, async ({ page }, info) => {
        await open(page, lineTile, theme);
        const target = page
            .locator('#storybook-root .fd-tile--line.fd-tile--action .fd-tile__action-indicator')
            .first();
        await target.scrollIntoViewIfNeeded();
        const initial = await observed(target, info, 'ltr');
        expect(parseFloat(initial.after.width)).toBe(32);
        for (const mode of ['ancestor', 'element']) {
            const owner = mode === 'element' ? target : page.locator('#storybook-root');
            await owner.evaluate((el) => el.setAttribute('dir', 'rtl'));
            try {
                const rtl = await observed(target, info, 'rtl-' + mode);
                expect.soft(rtl.after.transform, 'F04 pseudo mirrors in ' + mode).toBe('matrix(1, 0, 0, 1, 16, -16)');
                await info.attach('rtl-' + mode, {
                    body: await page.screenshot({ caret: 'initial' }),
                    contentType: 'image/png'
                });
            } finally {
                await owner.evaluate((el) => el.removeAttribute('dir'));
            }
        }
        expect((await observed(target, info, 'restored')).after).toEqual(initial.after);
    });
}
