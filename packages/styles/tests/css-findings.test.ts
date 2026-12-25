// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compile, compileString } from 'sass';
import postcss, { type Root } from 'postcss';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';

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
        it('F07 preserves automatic floating-footer stacking in ' + file, () => {
            expect(last(file, '.fd-bar--floating-footer', '--fdBar_Z_Index')).toBe('auto');
            expect(last(file, '.fd-bar', '--fdBar_Z_Index')).toBe('1');
            expect(last(file, '.fd-bar', 'z-index')).toBe('var(--fdBar_Z_Index)');
        });
    }
    const variants = ['', '--emphasized', '--attention', '--negative', '--positive', '--transparent', '--ghost'];
    for (const variant of variants) {
        it('F02 toggled-active border and inner colors ' + (variant || 'default'), () => {
            const selector = '.fd-button' + variant + '.fd-button--toggled.is-active';
            const border = last('button.scss', selector, '--fdButtonBorderColor');
            expect(border).toMatch(/^var\(--fdButtonToggledActivePrioritizedBorderColor,/);
            expect(
                last(
                    'button.scss',
                    '.fd-button' + variant + '.fd-button--toggled[aria-selected=true]',
                    '--fdButtonBorderColor'
                )
            ).toMatch(/^var\(--fdButtonToggledActivePrioritizedBorderColor,/);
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
    it('F09 direct layout title preserves inherited size while nested headings retain their token', () => {
        expect(last('layout-panel.scss', '.fd-layout-panel .fd-layout-panel__title', 'font-size')).toBe('inherit');
        expect(last('layout-panel.scss', '.fd-layout-panel .fd-layout-panel__title h5', 'font-size')).toBe(
            'var(--sapGroup_Title_FontSize)'
        );
    });
    for (const theme of horizon) {
        it('F10 inverted large status uses the specified duplex semibold family ' + theme, () => {
            expect(last('theming/' + theme + '.scss', ':root', '--fdObjectStatus_Inverted_Large_Font_Family')).toBe(
                'var(--sapFontSemiboldDuplexFamily)'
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

describe('Object List title typography', () => {
    it('uses the theme family with the existing generic family as fallback', () => {
        expect(
            last('object-list.scss', '.fd-object-list__object-identifier .fd-object-identifier__title', 'font-family')
        ).toBe('var(--fdObject_List_Title_Font_Family, var(--sapFontFamily))');
    });
    for (const theme of horizon) {
        it('uses duplex semibold without additional bolding in ' + theme, () => {
            const file = 'theming/' + theme + '.scss';
            expect(last(file, ':root', '--fdObject_List_Title_Font_Weight')).toBe('normal');
            expect(last(file, ':root', '--fdObject_List_Title_Font_Family')).toBe('var(--sapFontSemiboldDuplexFamily)');
            expect(last(file, ':root', '--fdObject_List_Title_Font_Size')).toBe('var(--sapFontHeader5Size)');
        });
    }
    for (const theme of fiori) {
        it('CONTROL preserves the generic family and existing size in ' + theme, () => {
            const file = 'theming/' + theme + '.scss';
            expect(declarations(file, ':root', '--fdObject_List_Title_Font_Family')).toEqual([]);
            expect(last(file, ':root', '--fdObject_List_Title_Font_Weight')).toBe('normal');
            expect(last(file, ':root', '--fdObject_List_Title_Font_Size')).toBe('var(--sapFontHeader4Size)');
        });
    }
});

describe('Message View visual specification', () => {
    it('uses the existing item-height variable for both densities', () => {
        expect(last('list.scss', '.fd-list--message-view', '--fdList_Item_Height')).toBe('2.75rem');
        expect(last('list.scss', '.fd-list--message-view', '--fdList_Message_View_Item_Byline_Height')).toBe(
            '3.325rem'
        );
        expect(
            last('list.scss', '[class*=-compact] .fd-list--message-view:not([class*=-cozy])', '--fdList_Item_Height')
        ).toBe('2rem');
        expect(
            last(
                'list.scss',
                '[class*=-compact] .fd-list--message-view:not([class*=-cozy])',
                '--fdList_Message_View_Item_Byline_Height'
            )
        ).toBe('3.25rem');
    });
    it('sizes regular rows while allowing wrapped rows to grow', () => {
        expect(last('list.scss', '.fd-list--message-view .fd-list__item', 'height')).toBe('var(--fdList_Item_Height)');
        expect(last('list.scss', '.fd-list--message-view .fd-list__link', 'height')).toBe('100%');
        expect(last('list.scss', '.fd-list--message-view.fd-list--wrap .fd-list__item', 'height')).toBe('auto');
        expect(last('list.scss', '.fd-list--message-view.fd-list--wrap .fd-list__item', 'min-height')).toBe(
            'var(--fdList_Item_Height)'
        );
    });
    it('centers icons in the specified rem column', () => {
        expect(last('list.scss', '.fd-list--message-view .fd-list__icon', 'display')).toBe('flex');
        expect(last('list.scss', '.fd-list--message-view .fd-list__icon', 'flex')).toBe('0 0 3rem');
        expect(last('list.scss', '.fd-list--message-view .fd-list__icon', 'justify-content')).toBe('center');
        expect(
            last('list.scss', '.fd-list--message-view .fd-list__icon .fd-object-status__icon', 'margin-inline-start')
        ).toBe('0');
    });
    it('keeps icon and arrow columns flush with the row borders', () => {
        for (const property of ['--fdList_Navigation_Link_Padding_Left', '--fdList_Navigation_Link_Padding_Right']) {
            expect(last('list.scss', '.fd-list--message-view .fd-list__link', property)).toBe('0');
        }
    });
    it('preserves semantic filter icon colors in Message View containers', () => {
        expect(
            last(
                'message-popover.scss',
                ':is(.fd-dialog, .fd-popover__body):has(.fd-message-view) .fd-segmented-button .fd-object-status',
                '--fdElementIconColor'
            )
        ).toBe('initial');
        expect(
            last(
                'message-popover.scss',
                ':is(.fd-dialog, .fd-popover__body):has(.fd-message-view) .fd-segmented-button .fd-object-status .fd-object-status__icon',
                'color'
            )
        ).toBe('var(--fdObjectStatus_Icon_Color)');
    });
    it('sizes Message View arrows without changing ordinary list arrows', () => {
        expect(last('list.scss', '.fd-list--message-view .fd-list__link::after', 'min-width')).toBe('3rem');
        expect(last('list.scss', '.fd-list--navigation-indication .fd-list__link::after', 'min-width')).toBe('2.5rem');
    });
    it('aligns detail text and its icon inside the specified outer padding', () => {
        expect(last('message-popover.scss', '.fd-message-view__details', 'padding')).toBe('1rem');
        expect(last('message-popover.scss', '.fd-message-view__details-title', 'display')).toBe('flex');
        expect(
            last('message-popover.scss', '.fd-message-view__details-title .fd-message-view__icon', 'margin-inline')
        ).toBe('0.5rem 1rem');
        expect(last('message-popover.scss', '.fd-message-view__details-description', 'margin-inline-start')).toBe(
            '2.5rem'
        );
        expect(last('message-popover.scss', '.fd-message-view__details > .fd-link', 'margin-inline-start')).toBe(
            '2.5rem'
        );
    });
    for (const story of ['cozy-message-popover', 'details-view']) {
        it('uses informative semantics for information icons in ' + story, () => {
            const markup = readFileSync(
                resolve('packages/styles/stories/Components/message-popover', story + '.example.html'),
                'utf8'
            );
            const dom = new JSDOM(markup);
            const icons = [
                ...dom.window.document.querySelectorAll(
                    '.fd-list--message-view .sap-icon--message-information, .fd-segmented-button .sap-icon--message-information'
                )
            ];
            expect(icons.length).toBeGreaterThan(0);
            for (const icon of icons)
                expect(icon.closest('.fd-object-status')?.classList.contains('fd-object-status--informative')).toBe(
                    true
                );
            dom.window.close();
        });
    }
});
