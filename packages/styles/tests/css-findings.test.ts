// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compile, compileString } from 'sass';
import postcss, { type Root } from 'postcss';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const source = resolve('packages/styles/src');
const options = { loadPaths: [source, resolve('node_modules')] };
const cache = new Map<string, Root>();
function css(file: string) {
    let tree = cache.get(file);
    if (!tree) {
        tree = postcss.parse(compile(resolve(source, file), options).css);
        cache.set(file, tree);
    }
    return tree;
}
function declarations(file: string, selector: string, property: string) {
    const values: string[] = [];
    css(file).walkRules((rule) => {
        if (rule.selectors.includes(selector))
            rule.walkDecls(property, (decl) => {
                values.push(decl.value);
            });
    });
    return values;
}
function last(file: string, selector: string, property: string) {
    const values = declarations(file, selector, property);
    expect(values.length, file + ' ' + selector + ' ' + property).toBeGreaterThan(0);
    return values.at(-1);
}
const fiori = ['sap_fiori_3', 'sap_fiori_3_dark', 'sap_fiori_3_hcb', 'sap_fiori_3_hcw'];
const horizon = ['sap_horizon', 'sap_horizon_dark', 'sap_horizon_hcb', 'sap_horizon_hcw'];

describe('css-validation compiled finding contracts', () => {
    for (const file of ['bar.scss', 'fundamental-styles.scss']) {
        it('F01 valid header token in ' + file, () => {
            expect(last(file, '.fd-bar--header', '--fdBar_Element_Text_Color')).toBe('var(--sapPageHeader_TextColor)');
        });
        it('F07 numeric map value in ' + file, () => {
            const probe = compileString(
                '@use "sass:map"; @import "new-settings"; .probe { z-index: map.get($fd-z-index-levels, "top"); }',
                options
            ).css;
            const value = /z-index: (\d+)/.exec(probe)?.[1];
            expect(value).toBeDefined();
            expect(last(file, '.fd-bar--floating-footer', '--fdBar_Z_Index')).toBe(value);
        });
    }
    const variants = ['', '--emphasized', '--attention', '--negative', '--positive', '--transparent', '--ghost'];
    for (const variant of variants) {
        it('F02 toggled-active border and inner colors ' + (variant || 'default'), () => {
            const selector = '.fd-button' + variant + '.fd-button--toggled.is-active';
            const border = last('button.scss', selector, '--fdButtonBorderColor');
            expect(border).toMatch(/^var\(--fdButtonPrioritizedBorderColor,/);
            expect(last('button.scss', selector, '--fdElementTextColor')).toBe(
                last('button.scss', selector, '--fdButtonColor')
            );
            expect(last('button.scss', selector, '--fdElementIconColor')).toBe(
                last('button.scss', selector, '--fdButtonColor')
            );
        });
    }
    for (const [file, selector] of [
        ['slider.scss', '.fd-slider__inner::before'],
        ['timepicker.scss', '.fd-time-picker__label::before'],
        ['upload-collection.scss', '.fd-upload-collection__text-separator::before']
    ]) {
        it('F03 pseudo reset preserves declarations without pseudo chains ' + file, () => {
            const invalid: string[] = [];
            css(file).walkRules((rule) => {
                invalid.push(...rule.selectors.filter((s) => /::(?:before|after)::(?:before|after)/.test(s)));
            });
            expect(invalid).toEqual([]);
            expect(declarations(file, selector, 'box-sizing')).toContain('border-box');
            expect(declarations(file, selector, 'font-weight')).toContain('normal');
        });
    }
    it('CONTROL default fd-reset expansion remains unchanged', () => {
        const tree = postcss.parse(compileString('@import "mixins"; .probe { @include fd-reset(); }', options).css);
        const rules: Record<string, Record<string, string>> = {};
        tree.walkRules((rule) => {
            const values: Record<string, string> = {};
            rule.walkDecls((decl) => {
                values[decl.prop] = decl.value;
            });
            for (const selector of rule.selectors) rules[selector] = values;
        });
        expect(rules['.probe']).toEqual({
            'font-size': 'var(--sapFontSize)',
            'line-height': 'normal',
            color: 'var(--sapTextColor)',
            'font-family': 'var(--sapFontFamily)',
            'font-weight': 'normal',
            'box-sizing': 'border-box',
            'forced-color-adjust': 'none',
            'padding-inline': '0',
            'padding-block': '0',
            'margin-inline': '0',
            'margin-block': '0',
            border: '0'
        });
        for (const pseudo of ['before', 'after'])
            expect(rules['.probe::' + pseudo]).toEqual({ 'box-sizing': 'inherit', 'font-size': 'inherit' });
    });
    it('F04 tile direction selector addresses element before pseudo-element', () => {
        const invalid: string[] = [];
        css('tile.scss').walkRules((rule) => {
            invalid.push(...rule.selectors.filter((s) => /::after\[dir/.test(s)));
        });
        expect(invalid).toEqual([]);
    });
    it('F05 grid active state colors actual descendants', () => {
        for (const state of [':active', '.is-active']) {
            for (const child of ['title', 'description']) {
                expect(
                    declarations(
                        'grid-list.scss',
                        '.fd-grid-list__more' + state + ' .fd-grid-list__more-' + child,
                        'color'
                    )
                ).toContain('var(--sapList_Active_TextColor)');
            }
        }
    });
    it('F06 no unsupported resize pseudo-element', () => {
        const invalid: string[] = [];
        css('resizable-card-layout.scss').walkRules((rule) => {
            invalid.push(...rule.selectors.filter((s) => s.includes('::content')));
        });
        expect(invalid).toEqual([]);
    });
    it('F08 group header uses defined SAP token', () => {
        expect(last('grid-list.scss', '.fd-grid-list__group-header', 'color')).toBe(
            'var(--sapList_GroupHeaderTextColor)'
        );
    });
    it('F09 direct layout title uses same size token as nested headings', () => {
        expect(last('layout-panel.scss', '.fd-layout-panel .fd-layout-panel__title', 'font-size')).toBe(
            'var(--sapGroup_Title_FontSize)'
        );
    });
    for (const theme of horizon.slice(0, 2)) {
        it('F10 inverted large status family ' + theme, () => {
            expect(last('theming/' + theme + '.scss', ':root', '--fdObjectStatus_Inverted_Large_Font_Family')).toBe(
                'var(--sapFontSemiboldFamily)'
            );
        });
    }
    for (const theme of [...fiori, ...horizon.slice(2)]) {
        it('F11 root defaults cannot alias button-local values ' + theme, () => {
            const file = 'theming/' + theme + '.scss';
            expect(last(file, ':root', '--fdButton_Split_Border_Color')).toBe('initial');
            expect(
                last(
                    file,
                    ':root',
                    theme.startsWith('sap_fiori')
                        ? '--fdButton_Split_Background_Color'
                        : '--fdButtonPrioritizedBackgroundColor'
                )
            ).toBe('initial');
            if (theme.startsWith('sap_horizon'))
                expect(last(file, ':root', '--fdButton_Split_Background_Color')).toBe('transparent');
        });
    }
    for (const theme of horizon.slice(0, 2)) {
        it('CONTROL normal Horizon split defaults ' + theme, () => {
            for (const prop of ['--fdButton_Split_Border_Color', '--fdButton_Split_Background_Color'])
                expect(last('theming/' + theme + '.scss', ':root', prop)).toBe('transparent');
        });
    }
    it('F12 default label uses existing accent-7 tokens', () => {
        expect(last('info-label.scss', '.fd-info-label', '--fdInfoLabel_Color')).toBe('var(--fdInfo_Label_Color7)');
        expect(last('info-label.scss', '.fd-info-label', '--fdInfoLabel_Background')).toBe(
            'var(--fdInfo_Label_Background_Color7)'
        );
    });
    it('F13 all eight undefined weight uses are removed together', () => {
        const files = [
            '_message-view.scss',
            'mixins/list/_list-message-view.scss',
            'theming/common/notification/_sap_fiori.scss',
            ...[...fiori, 'sap_fiori_3_light_dark'].map((theme) => 'theming/' + theme + '.scss')
        ];
        const remaining = files.filter((file) =>
            readFileSync(resolve(source, file), 'utf8').includes('--sapFontHeaderWeight')
        );
        expect(remaining).toEqual([]);
        expect(last('message-popover.scss', '.fd-message-view__details-title', 'font-weight')).toBe('normal');
        expect(last('list.scss', '.fd-list--message-view .fd-list__title', 'font-weight')).toBe('normal');
    });
    for (const theme of [...fiori, ...horizon]) {
        it('F14 defined default avatar hover alias ' + theme, () => {
            expect(last('theming/' + theme + '.scss', ':root', '--fdAvatarHoverBackgroundColor')).toBe(
                'var(--sapAvatar_6_Hover_Background)'
            );
        });
    }
    for (const theme of fiori) {
        it(
            (/hc[wb]$/.test(theme)
                ? 'CONTROL F15 high-contrast negative margin '
                : 'F15 preserves zero emphasized menu gap ') + theme,
            () => {
                expect(last('theming/' + theme + '.scss', ':root', '--fdButton_Menu_Emphasized_Margin')).toBe(
                    /hc[wb]$/.test(theme) ? 'calc(var(--sapButton_Emphasized_BorderWidth) * -1)' : '0'
                );
            }
        );
    }
});
