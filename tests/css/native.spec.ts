import { test, expect, type Locator, type Page } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };
import baseline from './f11-baseline.json' with { type: 'json' };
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
function fixture(name: string) {
    const entry = fixtures.find((item) => item.exportName === name);
    if (!entry) throw new Error('Missing fixture ' + name);
    return entry;
}
test.beforeEach(async ({ page }) => {
    await recordBeforeBootstrap(page);
});
test.afterEach(async ({ page }, info) => {
    await page.mouse.up();
    await info.attach('settled', { body: await page.screenshot({ caret: 'initial' }), contentType: 'image/png' });
    await settleRendering(page);
    expect(await page.evaluate(() => window.cssHarnessViolations), 'SETUP: no attributable CSP violations').toEqual([]);
});
async function colors(target: Locator) {
    return target.evaluate((el) => ({
        border: getComputedStyle(el).borderTopColor,
        background: getComputedStyle(el).backgroundColor
    }));
}
async function candidate(page: Page, target: Locator, names: string[], key: string, activeBorder?: string) {
    const before = await colors(target);
    const saved = baseline.values[key as keyof typeof baseline.values];
    expect(saved, 'Frozen baseline row exists').toBeDefined();
    expect.soft(before.background, key).toBe(saved[1]);
    if (activeBorder !== undefined) expect.soft(before.border, key + ' composition priority').toBe(activeBorder);
    else if (!key.endsWith('|toggled-active')) expect.soft(before.border, key).toBe(saved[0]);
    await page.locator('html').evaluate((el, keys) => {
        for (const key of keys) (el as HTMLElement).style.setProperty(key, 'initial');
    }, names);
    try {
        expect.soft(await colors(target)).toEqual(before);
    } finally {
        await page.locator('html').evaluate((el, keys) => {
            for (const key of keys) (el as HTMLElement).style.removeProperty(key);
        }, names);
    }
    return before;
}
for (const theme of themes) {
    for (const composition of ['Styles', 'SplitMenuButton', 'SegmentedButton']) {
        test('css-validation F11 real pointer matrix ' + composition + ' ' + theme, async ({ page }, info) => {
            test.setTimeout(90_000);
            await openFixture(page, fixture(composition), theme);
            const target = page.locator('#storybook-root .fd-button').first();
            const group = target.locator('..');
            const original = await target.getAttribute('class');
            const originalGroup = await group.getAttribute('class');
            const names = theme.startsWith('sap_fiori')
                ? ['--fdButton_Split_Border_Color', '--fdButton_Split_Background_Color']
                : /hc[wb]$/.test(theme)
                  ? ['--fdButton_Split_Border_Color', '--fdButtonPrioritizedBackgroundColor']
                  : [];
            const rows = [];
            try {
                for (const compact of [false, true])
                    for (const direction of ['ltr', 'inherited-rtl', 'element-rtl'])
                        for (const variant of [
                            '',
                            'emphasized',
                            'attention',
                            'negative',
                            'positive',
                            'transparent',
                            'ghost'
                        ]) {
                            await target.evaluate(
                                (el, args) => {
                                    el.className =
                                        'fd-button' +
                                        (args.variant ? ' fd-button--' + args.variant : '') +
                                        (args.compact ? ' is-compact' : '');
                                    if (args.direction === 'element-rtl') el.setAttribute('dir', 'rtl');
                                    else el.removeAttribute('dir');
                                },
                                { compact, direction, variant }
                            );
                            await page
                                .locator('#storybook-root')
                                .evaluate(
                                    (el, dir) => el.setAttribute('dir', dir === 'inherited-rtl' ? 'rtl' : 'ltr'),
                                    direction
                                );
                            if (composition === 'SplitMenuButton')
                                await group.evaluate((el, v) => {
                                    el.className = 'fd-button-split' + (v ? ' fd-button-split--' + v : '');
                                }, variant);
                            await target.scrollIntoViewIfNeeded();
                            const rect = await target.boundingBox();
                            if (!rect || rect.width <= 0 || rect.height <= 0)
                                throw new Error('SETUP: no native pointer geometry');
                            for (const toggled of [false, true]) {
                                await target.evaluate(
                                    (el, value) => el.classList.toggle('fd-button--toggled', value),
                                    toggled
                                );
                                await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
                                expect(await target.evaluate((el) => el.matches(':hover'))).toBe(true);
                                const hover = await candidate(
                                    page,
                                    target,
                                    names,
                                    [composition, theme, variant, toggled ? 'toggled-hover' : 'hover'].join('|')
                                );
                                await page.mouse.down();
                                try {
                                    expect(await target.evaluate((el) => el.matches(':active'))).toBe(true);
                                    const activeBorder =
                                        toggled && composition !== 'Styles' && /^sap_horizon(?:_dark)?$/.test(theme)
                                            ? 'rgba(0, 0, 0, 0)'
                                            : undefined;
                                    const active = await candidate(
                                        page,
                                        target,
                                        names,
                                        // The hovered toggled rule also owns the local prioritized background.
                                        [composition, theme, variant, toggled ? 'toggled-hover' : 'active'].join('|'),
                                        activeBorder
                                    );
                                    await page.mouse.move(1, 1);
                                    const activeOff = await target.evaluate((el) => ({
                                        active: el.matches(':active'),
                                        hover: el.matches(':hover')
                                    }));
                                    expect(activeOff).toEqual({ active: true, hover: false });
                                    const activeWithoutHover = await candidate(
                                        page,
                                        target,
                                        names,
                                        [composition, theme, variant, toggled ? 'toggled-active' : 'active'].join('|'),
                                        activeBorder
                                    );
                                    rows.push({
                                        compact,
                                        direction,
                                        variant,
                                        toggled,
                                        rect,
                                        hover,
                                        active,
                                        activeWithoutHover
                                    });
                                } finally {
                                    await page.mouse.up();
                                }
                            }
                        }
                if (composition === 'Styles') {
                    const states = [
                        { classes: '', prefix: '--fdButton' },
                        { classes: 'is-hover', prefix: '--fdButtonHover' },
                        { classes: 'is-active', prefix: '--fdButtonActive' },
                        { classes: 'is-selected', prefix: '--fdButtonSelected' },
                        { classes: 'fd-button--toggled', prefix: '--fdButtonToggled' },
                        { classes: 'fd-button--toggled is-hover', prefix: '--fdButtonToggledActive' }
                    ];
                    for (const state of states) {
                        await target.evaluate((el, s) => {
                            el.className = 'fd-button ' + s.classes;
                            (el as HTMLElement).style.setProperty(
                                s.prefix + 'PrioritizedBorderColor',
                                'rgb(11, 37, 73)'
                            );
                            (el as HTMLElement).style.setProperty(
                                s.prefix + 'PrioritizedBackgroundColor',
                                'rgb(83, 17, 59)'
                            );
                        }, state);
                        try {
                            expect
                                .soft(await colors(target), state.classes)
                                .toEqual({ border: 'rgb(11, 37, 73)', background: 'rgb(83, 17, 59)' });
                        } finally {
                            await target.evaluate((el, s) => {
                                (el as HTMLElement).style.removeProperty(s.prefix + 'PrioritizedBorderColor');
                                (el as HTMLElement).style.removeProperty(s.prefix + 'PrioritizedBackgroundColor');
                            }, state);
                        }
                    }
                }
            } finally {
                await target.evaluate((el, classes) => {
                    el.setAttribute('class', classes || '');
                    el.removeAttribute('dir');
                }, original);
                await group.evaluate((el, classes) => el.setAttribute('class', classes || ''), originalGroup);
                await page.locator('#storybook-root').evaluate((el) => el.removeAttribute('dir'));
                await info.attach('native-matrix', {
                    body: JSON.stringify({ browser: page.context().browser()?.version(), rows }),
                    contentType: 'application/json'
                });
            }
        });
    }
}
for (const wrapper of ['sap_fiori_3_light_dark', 'sap_fiori_3_set', 'sap_horizon_set']) {
    for (const colorScheme of ['light', 'dark'] as const)
        for (const contrast of wrapper.endsWith('light_dark')
            ? (['no-preference'] as const)
            : (['no-preference', 'more'] as const)) {
            const concrete = wrapper.startsWith('sap_horizon') ? 'sap_horizon' : 'sap_fiori_3';
            const direct =
                concrete +
                (contrast === 'more'
                    ? colorScheme === 'light'
                        ? '_hcw'
                        : '_hcb'
                    : colorScheme === 'dark'
                      ? '_dark'
                      : '');
            test(
                'css-validation media wrapper ' + wrapper + ' ' + colorScheme + ' ' + contrast,
                async ({ page }, info) => {
                    await page.emulateMedia({ colorScheme, contrast });
                    await openFixture(page, fixture('Styles'), direct);
                    const expected = await page
                        .locator('#storybook-root .fd-button')
                        .first()
                        .evaluate((el) => ({
                            color: getComputedStyle(el).color,
                            background: getComputedStyle(el).backgroundColor,
                            textToken: getComputedStyle(el).getPropertyValue('--sapTextColor').trim()
                        }));
                    await openFixture(page, fixture('Styles'), wrapper);
                    const actual = await page
                        .locator('#storybook-root .fd-button')
                        .first()
                        .evaluate((el) => ({
                            color: getComputedStyle(el).color,
                            background: getComputedStyle(el).backgroundColor,
                            textToken: getComputedStyle(el).getPropertyValue('--sapTextColor').trim()
                        }));
                    const resources = await page.evaluate(() =>
                        performance.getEntriesByType('resource').map((r) => r.name)
                    );
                    expect(resources.some((name) => name.includes('/assets/' + wrapper + '-'))).toBe(true);
                    expect(actual).toEqual(expected);
                    await info.attach('media-branch', {
                        body: JSON.stringify({ wrapper, direct, colorScheme, contrast, expected, actual, resources }),
                        contentType: 'application/json'
                    });
                }
            );
        }
}
