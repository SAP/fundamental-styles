import { DocsContainer } from '@storybook/addon-docs/blocks';
import {
    fundamentalTheme,
    withContentDensity,
    withDirectionality,
    withThemeProvider,
    loadThemeVariables
} from 'fundamental-styles/storybook';
import { MainDocPage } from './MainDocPage';
import { Preview } from '@storybook/html-vite';

export default {
    parameters: {
        docs: {
            container: DocsContainer,
            page: MainDocPage,
            theme: fundamentalTheme,
            source: {
                transform:  (src) => {
                    // we strip out the () =>` ` from the story
                    // so that the source can be formatted and
                    // rendered as HTML.
                    const SOURCE_REGEX = /^\(\) => `((.|\n)*)`$/;
                    const match = SOURCE_REGEX.exec(src);
                    return match ? match[1] : src;
                }
            },
            story: {
                inline: true
            }
        },
        options: {
            initialActive: 'docs'
        }
    },

    initialGlobals: {
        directionality: 'ltr',
        contentDensity: 'cozy'
    },
    globalTypes : {
        ['styles-theme']: {},
        ['cx-theme']: {},
        ['common-css-theme']: {},
        directionality: {
            title: 'Directionality',
            description: 'Directionality of components'
        },
        contentDensity: {
            title: 'Content Density',
            description: 'Content Density of components'
        }
    },

    decorators: [withDirectionality, withThemeProvider, withContentDensity],
    loaders: [loadThemeVariables],
    tags: ['autodocs']
} as Preview;
