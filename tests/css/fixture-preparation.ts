import { expect, type Page, type TestInfo } from '@playwright/test';
import type { Fixture } from './harness';
import angles from './clock-inputs.json' with { type: 'json' };

export async function verifyPreparedFixture(page: Page, fixture: Fixture, testInfo: TestInfo) {
    if (!fixture.preparedExample) return;
    const mappingResponse = await page.request.get('/css-harness/mapping.json');
    expect(mappingResponse.ok()).toBe(true);
    const mapping = await mappingResponse.json();
    expect(mapping.find((entry: Fixture) => entry.id === fixture.id)).toEqual(fixture);
    await expect(page.locator('[data-css-fixture="' + fixture.id + '"]')).toHaveCount(1);
    const root = page.locator('#storybook-root');
    const rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    const css = async (name: string, count: number, properties: Record<string, string>) => {
        const elements = root.locator('.css-fixture__' + name);
        await expect(elements).toHaveCount(count);
        for (const element of await elements.all()) {
            for (const [property, value] of Object.entries(properties))
                await expect(element).toHaveCSS(property, value);
        }
    };
    const image = async (name: string, count: number, path: string) => {
        const url = new URL(path, page.url()).href;
        await css(name, count, { 'background-image': 'url("' + url + '")' });
        const loaded = await page.evaluate(async (url) => {
            const image = new Image();
            image.src = url;
            await image.decode();
            return { url: image.currentSrc, width: image.naturalWidth, height: image.naturalHeight };
        }, url);
        expect(loaded.width).toBeGreaterThan(0);
        expect(loaded.height).toBeGreaterThan(0);
        await testInfo.attach('loaded-image-' + name, {
            body: JSON.stringify(loaded),
            contentType: 'application/json'
        });
    };
    switch (fixture.id.replace('sap-design-components-', '')) {
        case 'bar--header':
            await image('avatar-1', 1, '/assets/images/avatars/1.svg');
            break;
        case 'bar--floating-footer': {
            await css('footer-spacer', 1, { 'margin-bottom': 2 * rem + 'px' });
            await css('footer-container', 1, {
                position: 'relative',
                height: '400px',
                'background-color': 'rgb(169, 169, 169)'
            });
            const geometry = await root.locator('.css-fixture__footer-container').evaluate((element) => {
                const parent = element.parentElement;
                if (!parent) throw new Error('Fixture descendant has no parent');
                const parentStyle = getComputedStyle(parent);
                const width =
                    parent.clientWidth - parseFloat(parentStyle.paddingLeft) - parseFloat(parentStyle.paddingRight);
                const style = getComputedStyle(element);
                return {
                    width,
                    actual: element.getBoundingClientRect().width,
                    left: parseFloat(style.marginLeft),
                    right: parseFloat(style.marginRight)
                };
            });
            expect(geometry.actual).toBeCloseTo(geometry.width * 0.7, 1);
            expect(geometry.left).toBeCloseTo(geometry.right, 1);
            break;
        }
        case 'slider--standard': {
            await expect(root.locator('.css-fixture__slider-handle')).toHaveCount(4);
            await expect(root.locator('.css-fixture__slider-range')).toHaveCount(4);
            const values = await root
                .locator('.css-fixture__slider-handle, .css-fixture__slider-range')
                .evaluateAll((elements) =>
                    elements.map((element) => {
                        const parent = element.parentElement;
                        if (!parent) throw new Error('Fixture descendant has no parent');
                        const style = getComputedStyle(element);
                        return {
                            expected: parent.clientWidth / 2,
                            actual: parseFloat(
                                element.classList.contains('css-fixture__slider-handle') ? style.left : style.width
                            )
                        };
                    })
                );
            for (const value of values) expect(value.actual).toBeCloseTo(value.expected, 1);
            await expect(root.locator('[role="slider"][aria-valuenow="50"]')).toHaveCount(4);
            break;
        }
        case 'time-picker--hours-24-cozy': {
            await css('clock', 1, { 'min-height': '500px' });
            await expect(root.locator('.css-fixture__clock')).toHaveAttribute('data-css-clock-ready', 'true');
            const clock = await root.locator('.css-fixture__clock-item').evaluateAll((elements) =>
                elements.map((element) => ({
                    input: (element as HTMLElement).style.getPropertyValue('--deg'),
                    computed: getComputedStyle(element).getPropertyValue('--deg'),
                    labels: [...element.querySelectorAll('.fd-time-picker__number')].map((label) => ({
                        text: label.textContent,
                        rect: label.getBoundingClientRect().toJSON()
                    }))
                }))
            );
            expect(clock.map((item) => item.input)).toEqual(angles);
            expect(clock.map((item) => item.computed)).toEqual(angles);
            const labels = clock.slice(0, 60).flatMap((item) => item.labels);
            expect(labels).toHaveLength(24);
            expect(new Set(labels.map(({ rect }) => Math.round(rect.x) + ',' + Math.round(rect.y))).size).toBe(24);
            await expect(root.locator('.fd-time-picker__input')).toHaveValue('19:00');
            await expect(root.locator('.fd-time-picker__number--selected')).toHaveText('19');
            await testInfo.attach('clock-inputs-and-labels', {
                body: JSON.stringify(clock),
                contentType: 'application/json'
            });
            break;
        }
        case 'upload-collection--standard':
            await css('upload-small', 1, { width: 29.5 * rem + 'px' });
            break;
        case 'generic-tiles--tile-in-action-mode':
            await expect(root.locator('.fddocs-container')).toHaveCSS('gap', 2 * rem + 'px');
            await image('tile-profile', 2, '/assets/images/avatars/profile_image.png');
            await image('tile-background', 2, '/assets/images/backgrounds/windmills.jpg');
            await css('tile-background', 2, { 'background-size': 'cover' });
            await expect(root.locator('.fd-tile__action-indicator')).toHaveCount(4);
            break;
        case 'grid-list-grid-list--more':
            await css('grid-more', 1, { 'min-height': '400px' });
            await expect(root.locator('.fd-grid-list__more-title')).toHaveText('More');
            await expect(root.locator('.fd-grid-list__more-description')).toHaveText('[ 5 / 10 ]');
            break;
        case 'grid-list-grid-list--group':
            await css('grid-group', 1, { 'min-height': '600px' });
            await expect(root.locator('.fd-grid-list__group-header')).toHaveText([
                'Company: Company A',
                'Company: Company B'
            ]);
            break;
        case 'notifications--notification-group':
            await css('notification-group', 1, { 'margin-bottom': '1300px' });
            break;
        case 'object-status--inverted':
            await css('status-container', 1, { 'align-items': 'baseline', gap: rem + 'px' });
            await expect(root.locator('.css-fixture__status-container .fd-object-status--large')).toHaveCount(11);
            break;
        case 'object-list--standard':
            await image('product-image', 4, '/assets/images/products/fitbit.png');
            await expect(root.locator('.fd-object-identifier__title')).toHaveCount(4);
            break;
        case 'avatar--interactive':
            await css('avatar-row', 6, {
                display: 'flex',
                gap: 1.4 * rem + 'px',
                'flex-wrap': 'wrap',
                'align-items': 'center'
            });
            await image('portrait-1', 6, '/assets/images/portraits/L_80x80_M1.png');
            await root.locator('.fd-avatar').first().hover();
            expect(
                await root
                    .locator('.fd-avatar')
                    .first()
                    .evaluate((element) => element.matches(':hover'))
            ).toBe(true);
            break;
        case 'avatar-group--group-type-interaction-states':
            await css('avatar-group', 1, { 'min-height': '400px' });
            await image('portrait-1', 5, '/assets/images/portraits/L_80x80_M1.png');
            await image('portrait-2', 5, '/assets/images/portraits/L_80x80_M2.png');
            await expect(root.locator('.fd-avatar-group__popover-control')).toHaveCount(5);
            break;
        case 'message-popover--details-view':
        case 'message-popover--cozy-message-popover': {
            await css('message-container', 1, { height: '500px' });
            await css('message-popover', 1, { 'margin-top': '300px' });
            const placement = await root.locator('.css-fixture__message-body').evaluate((element) => {
                const parent = element.parentElement;
                if (!parent) throw new Error('Fixture descendant has no parent');
                return {
                    bottom: parseFloat(getComputedStyle(element).bottom),
                    parentHeight: parent.clientHeight,
                    edge: element.getBoundingClientRect().bottom,
                    parentTop: parent.getBoundingClientRect().top
                };
            });
            expect(placement.bottom).toBeCloseTo(placement.parentHeight, 1);
            expect(placement.edge).toBeCloseTo(placement.parentTop, 1);
            break;
        }
        default:
            throw new Error('Missing explicit preparation contract: ' + fixture.id);
    }
    const descendants = await root
        .locator(
            '[class*="css-fixture__"], .fd-tile__action-indicator, .fd-grid-list__more-title, .fd-grid-list__more-description, .fd-grid-list__group-header, .fd-object-identifier__title'
        )
        .evaluateAll((elements) =>
            elements.map((element) => {
                const ancestors = [];
                for (let current: Element | null = element; current; current = current.parentElement) {
                    ancestors.push({
                        classes: current.className,
                        position: getComputedStyle(current).position,
                        rect: current.getBoundingClientRect().toJSON(),
                        offsetParent: (current as HTMLElement).offsetParent?.className ?? null
                    });
                }
                return { classes: element.className, ancestors };
            })
        );
    await testInfo.attach('prepared-descendants', {
        body: JSON.stringify(descendants),
        contentType: 'application/json'
    });
}
