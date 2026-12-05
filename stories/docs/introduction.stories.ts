import { fundamentalTheme as theme } from 'fundamental-styles/storybook';
import { DocsContainer as container } from '@storybook/addon-docs/blocks';
import GettingStartedPage from './GettingStartedPage';

export default {
    title: 'Docs / Introduction',
    component: () => {
        return null;
    },
    parameters: {
        docs: {
            container,
            page: GettingStartedPage,
            theme
        },
        previewTabs: {
            canvas: {
                hidden: true
            }
        },
        viewMode: 'docs',
        visualDisabled: true,
        docsOnly: true
    }
};

export const Overview = {
    render: () => {
        /*
          this will serve as default redirect to the docs page,
          otherwise it will render this empty div without ability
          to select 'docs'
         */
        return '<div></div>';
    },

    parameters: {
        title: 'Overview',
        storyshots: { disable: true },
        viewMode: 'docs',
        docsOnly: true
    }
};
