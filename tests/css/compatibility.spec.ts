import { test, expect } from '@playwright/test';
import fixtures from './fixtures.json' with { type: 'json' };
import baseline from './f11-baseline.json' with { type: 'json' };
import { openFixture, recordBeforeBootstrap, capturePreparation, settleRendering } from './harness';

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
    await info.attach('settled', { body: await page.screenshot({ caret: 'initial' }), contentType: 'image/png' });
    await settleRendering(page);
    expect(
        await page.evaluate(() => window.cssHarnessViolations),
        'SETUP: CSP through interaction/cleanup/screenshot'
    ).toEqual([]);
});
for (const theme of themes) {
    for (const [name, selector, pseudo] of [
        ['Standard', '.fd-slider__inner', '::before'],
        ['Hours24Cozy', '.fd-time-picker__label', '::before'],
        ['Standard', '.fd-upload-collection__text-separator', '::before']
    ]) {
        const entry = fixtures.find(
            (item) =>
                item.exportName === name &&
                (selector.includes('slider')
                    ? item.id.includes('slider')
                    : selector.includes('upload')
                      ? item.id.includes('upload')
                      : item.id.includes('time-picker'))
        );
        if (!entry) throw new Error('Missing F03 fixture ' + selector);
        test('css-validation F03 compatibility ' + selector + ' ' + theme, async ({ page }, info) => {
            await openFixture(page, entry, theme);
            const target = page.locator('#storybook-root ' + selector).first();
            const value = await target.evaluate((el, p) => {
                const s = getComputedStyle(el, p);
                return {
                    width: s.width,
                    height: s.height,
                    boxSizing: s.boxSizing,
                    weight: s.fontWeight,
                    content: s.content,
                    color: s.color,
                    background: s.backgroundColor,
                    position: s.position,
                    rect: el.getBoundingClientRect().toJSON()
                };
            }, pseudo);
            await info.attach('pseudo', { body: JSON.stringify(value), contentType: 'application/json' });
            expect(value.boxSizing).toBe('border-box');
            expect(value.weight).toBe('400');
            expect(value.content).not.toBe('none');
            const labelColor = await target.evaluate((el) => {
                const probe = document.createElement('span');
                probe.style.color = 'var(--sapContent_LabelColor)';
                el.append(probe);
                const color = getComputedStyle(probe).color;
                probe.remove();
                return color;
            });
            if (!selector.includes('slider')) expect(value.color).toBe(labelColor);
            if (selector.includes('slider')) {
                const endpoint = await target.evaluate((el) => {
                    const probe = document.createElement('span');
                    probe.style.width = 'var(--fdSlider_Endpoint_Size)';
                    probe.style.backgroundColor = 'var(--fdSlider_Endpoint_Active_Background)';
                    probe.style.position = 'absolute';
                    el.append(probe);
                    const width = getComputedStyle(probe).width;
                    const beforeBackground = getComputedStyle(probe).backgroundColor;
                    probe.style.backgroundColor = 'var(--fdSlider_Endpoint_Background)';
                    const afterBackground = getComputedStyle(probe).backgroundColor;
                    probe.remove();
                    return {
                        width,
                        afterWidth: getComputedStyle(el, '::after').width,
                        beforeBackground,
                        afterBackground,
                        actualAfterBackground: getComputedStyle(el, '::after').backgroundColor
                    };
                });
                expect(value.width).toBe(endpoint.width);
                expect(endpoint.afterWidth).toBe(endpoint.width);
                expect(value.width).toBe(value.height);
                expect(value.background).toBe(endpoint.beforeBackground);
                expect(endpoint.actualAfterBackground).toBe(endpoint.afterBackground);
            }
            if (selector.includes('time-picker')) {
                expect(value.position).toBe('absolute');
                expect(parseFloat(value.width)).toBeGreaterThan(0);
            }
            if (selector.includes('upload')) expect(value.content).toContain('•');
            await capturePreparation(page, entry, info);
        });
    }
    for (const [name, orientation, cursor, dimension] of [
        ['ResizeCardHorizontalDirection', 'vertical', 'ew-resize', 'width'],
        ['ResizeCardVerticalDirection', 'horizontal', 'ns-resize', 'height']
    ]) {
        test('css-validation F06 compatibility handle ' + orientation + ' ' + theme, async ({ page }, info) => {
            const entry = fixture(name);
            await openFixture(page, entry, theme);
            const target = page.locator('#storybook-root .fd-resizable-card-layout__resize--' + orientation).first();
            const value = await target.evaluate(
                (el, axis) => ({
                    size: getComputedStyle(el).getPropertyValue(axis),
                    cursor: getComputedStyle(el).cursor,
                    rect: el.getBoundingClientRect().toJSON(),
                    parent: (el as HTMLElement).offsetParent?.className,
                    position: el.parentElement ? getComputedStyle(el.parentElement).position : null
                }),
                dimension
            );
            await info.attach('handle', { body: JSON.stringify(value), contentType: 'application/json' });
            expect(value.size).toBe('1px');
            expect(value.cursor).toBe(cursor);
            expect(value.rect.width).toBeGreaterThan(0);
            expect(value.rect.height).toBeGreaterThan(0);
            await capturePreparation(page, entry, info);
        });
    }
    for (const name of ['Interactive', 'GroupTypeInteractionStates']) {
        test(
            'css-validation F14 compatibility avatar defaults and consumer ' + name + ' ' + theme,
            async ({ page }, info) => {
                const entry = fixture(name);
                await openFixture(page, entry, theme);
                const target = page.locator('#storybook-root .fd-avatar').first();
                const original = await target.getAttribute('class');
                const hoverTarget =
                    name === 'Interactive'
                        ? target
                        : page.locator('#storybook-root .fd-avatar-group__popover-control').first();
                await hoverTarget.hover();
                const accent = await target.evaluate((el) => getComputedStyle(el).backgroundColor);
                await target.evaluate((el) => el.classList.remove('fd-avatar--accent-color-1'));
                try {
                    const baseline = await target.evaluate((el) => ({
                        background: getComputedStyle(el).backgroundColor,
                        token: getComputedStyle(el).getPropertyValue('--sapAvatar_6_Hover_Background').trim()
                    }));
                    expect(baseline.token).not.toBe('');
                    const wanted = await target.evaluate((el) => {
                        const p = document.createElement('span');
                        p.style.backgroundColor = 'var(--sapAvatar_6_Hover_Background)';
                        el.append(p);
                        const value = getComputedStyle(p).backgroundColor;
                        p.remove();
                        return value;
                    });
                    expect(baseline.background).toBe(wanted);
                    await target.evaluate((el) =>
                        (el as HTMLElement).style.setProperty('--fdAvatarHoverBackgroundColor', 'rgb(83, 17, 59)')
                    );
                    expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(83, 17, 59)');
                    await target.evaluate((el) =>
                        (el as HTMLElement).style.removeProperty('--fdAvatarHoverBackgroundColor')
                    );
                    expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
                        baseline.background
                    );
                    for (const [modifier, token] of [
                        ['transparent', '--sapAvatar_Lite_Background'],
                        ['tile', '--sapTile_Background'],
                        ['placeholder', '--sapContent_ImagePlaceholderBackground'],
                        ['thumbnail', '--sapAvatar_Lite_Background'],
                        ['overflow', '--sapButton_Hover_Background']
                    ]) {
                        await target.evaluate((el, name) => el.classList.add('fd-avatar--' + name), modifier);
                        try {
                            const expected = await target.evaluate((el, key) => {
                                const probe = document.createElement('span');
                                probe.style.backgroundColor = 'var(' + key + ')';
                                el.append(probe);
                                const color = getComputedStyle(probe).backgroundColor;
                                probe.remove();
                                return color;
                            }, token);
                            expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor), modifier).toBe(
                                expected
                            );
                            await target.evaluate((el) =>
                                (el as HTMLElement).style.setProperty(
                                    '--fdAvatarHoverBackgroundColor',
                                    'rgb(83, 17, 59)'
                                )
                            );
                            expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
                                'rgb(83, 17, 59)'
                            );
                        } finally {
                            await target.evaluate((el, name) => {
                                el.classList.remove('fd-avatar--' + name);
                                (el as HTMLElement).style.removeProperty('--fdAvatarHoverBackgroundColor');
                            }, modifier);
                        }
                        expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
                            baseline.background
                        );
                    }
                    await info.attach('avatar-fallback', {
                        body: JSON.stringify({ accent, baseline }),
                        contentType: 'application/json'
                    });
                } finally {
                    await target.evaluate((el, classes) => {
                        el.setAttribute('class', classes || '');
                        (el as HTMLElement).style.removeProperty('--fdAvatarHoverBackgroundColor');
                    }, original);
                }
                expect(await target.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(accent);
            }
        );
    }
    if (theme.startsWith('sap_fiori')) {
        for (const density of ['cozy', 'compact']) {
            test('css-validation F15 split margin directions ' + density + ' ' + theme, async ({ page }, info) => {
                await openFixture(page, fixture('SplitMenuButton'), theme);
                const group = page.locator('#storybook-root .fd-button-split--emphasized').first();
                if (density === 'compact') await group.evaluate((el) => el.classList.add('is-compact'));
                const target = group.locator('button').first();
                for (const direction of ['ltr', 'inherited-rtl', 'element-rtl']) {
                    const owner = direction === 'inherited-rtl' ? page.locator('#storybook-root') : group;
                    await owner.evaluate((el, dir) => el.setAttribute('dir', dir), direction === 'ltr' ? 'ltr' : 'rtl');
                    try {
                        const value = await target.evaluate((el) => {
                            const s = getComputedStyle(el),
                                g = getComputedStyle(el.parentElement || el, '::after');
                            return {
                                margin: s.direction === 'rtl' ? s.marginLeft : s.marginRight,
                                width: s.borderRightWidth,
                                rect: el.getBoundingClientRect().toJSON(),
                                parent: (el as HTMLElement).offsetParent?.className,
                                separator: { left: g.left, right: g.right, width: g.width }
                            };
                        });
                        await info.attach(direction, { body: JSON.stringify(value), contentType: 'application/json' });
                        await info.attach(direction + '-placement', {
                            body: await page.screenshot({ caret: 'initial' }),
                            contentType: 'image/png'
                        });
                        const sign = /hc[wb]$/.test(theme) ? -1 : 1;
                        expect
                            .soft(parseFloat(value.margin), 'F15 margin equals signed border width')
                            .toBe(sign * parseFloat(value.width));
                    } finally {
                        await owner.evaluate((el) => el.removeAttribute('dir'));
                    }
                }
            });
        }
    }
    for (const composition of ['Styles', 'SplitMenuButton', 'SegmentedButton']) {
        test('css-validation F11 candidate compatibility ' + composition + ' ' + theme, async ({ page }, info) => {
            await openFixture(page, fixture(composition), theme);
            const target = page.locator('#storybook-root .fd-button').first();
            const owner = composition === 'Styles' ? target : target.locator('..');
            const original = await target.getAttribute('class');
            const originalOwner = await owner.getAttribute('class');
            const observations = [];
            const candidates = theme.startsWith('sap_fiori')
                ? ['--fdButton_Split_Border_Color', '--fdButton_Split_Background_Color']
                : /hc[wb]$/.test(theme)
                  ? ['--fdButton_Split_Border_Color', '--fdButtonPrioritizedBackgroundColor']
                  : [];
            try {
                for (const density of ['cozy', 'compact']) {
                    for (const direction of ['ltr', 'inherited-rtl', 'element-rtl']) {
                        await page
                            .locator('#storybook-root')
                            .evaluate(
                                (el, dir) => el.setAttribute('dir', dir === 'inherited-rtl' ? 'rtl' : 'ltr'),
                                direction
                            );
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
                                        (args.density === 'compact' ? ' is-compact' : '');
                                    if (args.direction === 'element-rtl') el.setAttribute('dir', 'rtl');
                                    else el.removeAttribute('dir');
                                },
                                { variant, density, direction }
                            );
                            if (composition === 'SplitMenuButton')
                                await owner.evaluate((el, v) => {
                                    el.className = 'fd-button-split' + (v ? ' fd-button-split--' + v : '');
                                }, variant);
                            for (const state of [
                                'default',
                                'hover',
                                'active',
                                'toggled',
                                'toggled-hover',
                                'toggled-active',
                                'disabled'
                            ]) {
                                const result = await target.evaluate(
                                    (el, args) => {
                                        const button = el as HTMLButtonElement;
                                        button.classList.toggle('is-hover', args.state.includes('hover'));
                                        button.classList.toggle('is-active', args.state.includes('active'));
                                        button.classList.toggle('fd-button--toggled', args.state.includes('toggled'));
                                        button.disabled = args.state === 'disabled';
                                        const sample = () => {
                                            const s = getComputedStyle(button);
                                            return { border: s.borderTopColor, background: s.backgroundColor };
                                        };
                                        const before = sample();
                                        for (const key of args.candidates)
                                            document.documentElement.style.setProperty(key, 'initial');
                                        const after = sample();
                                        for (const key of args.candidates)
                                            document.documentElement.style.removeProperty(key);
                                        return { before, after };
                                    },
                                    { state, candidates }
                                );
                                expect
                                    .soft(result.after, [variant, density, direction, state].join('/'))
                                    .toEqual(result.before);
                                const saved =
                                    baseline.values[
                                        [composition, theme, variant, state].join('|') as keyof typeof baseline.values
                                    ];
                                expect(saved, 'Frozen F11 baseline row exists').toBeDefined();
                                expect.soft(result.before.background).toBe(saved[1]);
                                if (state !== 'toggled-active') expect.soft(result.before.border).toBe(saved[0]);
                                observations.push({ variant, density, direction, state, ...result });
                            }
                        }
                    }
                }
                await target.evaluate((el) => {
                    el.className = 'fd-button';
                    (el as HTMLButtonElement).disabled = false;
                    el.removeAttribute('dir');
                });
                await page.mouse.move(1, 1);
                const keys =
                    composition === 'Styles'
                        ? ['--fdButtonPrioritizedBorderColor', '--fdButtonPrioritizedBackgroundColor']
                        : ['--fdButton_Split_Border_Color', '--fdButton_Split_Background_Color'];
                const scopes = [page.locator('html'), composition === 'Styles' ? target.locator('..') : owner, target];
                const restored = await target.evaluate((el) => ({
                    border: getComputedStyle(el).borderTopColor,
                    background: getComputedStyle(el).backgroundColor
                }));
                for (const scope of scopes) {
                    await scope.evaluate((el, names) => {
                        (el as HTMLElement).style.setProperty(names[0], 'rgb(11, 37, 73)');
                        (el as HTMLElement).style.setProperty(names[1], 'rgb(83, 17, 59)');
                    }, keys);
                    const colors = await target.evaluate((el) => ({
                        border: getComputedStyle(el).borderTopColor,
                        background: getComputedStyle(el).backgroundColor
                    }));
                    expect.soft(colors).toEqual({ border: 'rgb(11, 37, 73)', background: 'rgb(83, 17, 59)' });
                    await scope.evaluate((el, names) => {
                        for (const key of names) (el as HTMLElement).style.removeProperty(key);
                    }, keys);
                    expect(
                        await target.evaluate((el) => ({
                            border: getComputedStyle(el).borderTopColor,
                            background: getComputedStyle(el).backgroundColor
                        }))
                    ).toEqual(restored);
                }
                const conflict = ['rgb(11, 37, 73)', 'rgb(83, 17, 59)', 'rgb(7, 61, 29)'];
                try {
                    for (let index = 0; index < scopes.length; index++) {
                        await scopes[index].evaluate(
                            (el, args) => {
                                for (const key of args.keys) (el as HTMLElement).style.setProperty(key, args.value);
                            },
                            { keys, value: conflict[index] }
                        );
                        expect(
                            await target.evaluate((el) => ({
                                border: getComputedStyle(el).borderTopColor,
                                background: getComputedStyle(el).backgroundColor
                            }))
                        ).toEqual({ border: conflict[index], background: conflict[index] });
                    }
                    for (let index = scopes.length - 1; index >= 0; index--) {
                        await scopes[index].evaluate((el, names) => {
                            for (const key of names) (el as HTMLElement).style.removeProperty(key);
                        }, keys);
                        expect(
                            await target.evaluate((el) => ({
                                border: getComputedStyle(el).borderTopColor,
                                background: getComputedStyle(el).backgroundColor
                            }))
                        ).toEqual(
                            index === 0 ? restored : { border: conflict[index - 1], background: conflict[index - 1] }
                        );
                    }
                } finally {
                    for (const scope of scopes)
                        await scope.evaluate((el, names) => {
                            for (const key of names) (el as HTMLElement).style.removeProperty(key);
                        }, keys);
                }
            } finally {
                await target.evaluate((el, classes) => {
                    el.setAttribute('class', classes || '');
                    (el as HTMLButtonElement).disabled = false;
                    el.removeAttribute('dir');
                }, original);
                if (composition !== 'Styles')
                    await owner.evaluate((el, classes) => el.setAttribute('class', classes || ''), originalOwner);
                await page.locator('#storybook-root').evaluate((el) => el.removeAttribute('dir'));
                await page.locator('html').evaluate((el, names) => {
                    for (const key of names) (el as HTMLElement).style.removeProperty(key);
                }, candidates);
                await info.attach('candidate-differential', {
                    body: JSON.stringify(observations),
                    contentType: 'application/json'
                });
            }
        });
    }
}
