import { makeDecorator } from 'storybook/preview-api';
import type { Loader } from '@storybook/html-vite';
import { getPackage } from 'fundamental-styles/utils';

let loadedThemeStyleTag: [string, HTMLStyleElement] | null = null;

interface ThemeVariablesLoaderResult {
    themeKey: string | null;
    themeVariables: string;
}

function clearThemeVariables() {
    loadedThemeStyleTag?.[1]?.remove();
    loadedThemeStyleTag = null;
}

function syncThemeVariables(id: string, themeVariables: string) {
    if (loadedThemeStyleTag?.[0] === id) {
        return;
    }

    const styleTag = document.createElement('style');
    styleTag.innerText = themeVariables;
    document.head.appendChild(styleTag);
    loadedThemeStyleTag?.[1]?.remove();
    loadedThemeStyleTag = [id, styleTag];
}

export const loadThemeVariables: Loader = async (context) => {
    const pkg = getPackage(context);
    if (!pkg) {
        return { themeKey: null, themeVariables: '' };
    }

    const parameterTheme = context.parameters['theme'];
    const globalTheme = context.globals[`${pkg.value}-theme`];
    const themeId =
        (typeof parameterTheme === 'string' && parameterTheme) ||
        (typeof globalTheme === 'string' && globalTheme) ||
        pkg.defaultTheme;
    const theme = pkg.themes.find((candidate) => candidate.id === themeId);

    return {
        themeKey: `${pkg.value}@${themeId}`,
        themeVariables: theme ? await theme.loadVariables() : ''
    };
};

// this is a story decorator, used to inject link style tags
// into the HTML document, based on the current selected theme
// from the addon toolbar and current component.
export const withThemeProvider = makeDecorator({
    name: 'withThemeProvider',
    parameterName: 'themes',
    wrapper(storyFn, context) {
        const loaded = context.loaded as ThemeVariablesLoaderResult | undefined;
        if (loaded?.themeKey) {
            syncThemeVariables(loaded.themeKey, loaded.themeVariables);
        } else {
            clearThemeVariables();
        }
        return storyFn(context);
    }
});
