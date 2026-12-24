// This file has been automatically migrated to valid ESM format by Storybook.
import type { StorybookConfig } from '@storybook/html-vite';
import { readFileSync } from 'fs';
import { mergeConfig } from 'vite';
import { loadCsf } from './custom/addons/utilities/storybook-csf.js';
import { getOwner } from './custom/addons/utilities/get-owner.js';
import { relative, dirname, join } from 'path';
import remarkGfm from 'remark-gfm';
import { storybookPackages } from '../projects.js';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'node:module';
import { cssValidationFixtures } from '../tests/css/storybook-fixtures.mjs';

type StorybookIndexer = Extract<
    NonNullable<StorybookConfig['experimental_indexers']>,
    readonly unknown[]
>[number];

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);

const storiesToInclude = () => {
    const mode = process.env.STORYBOOK_ENV;
    switch (mode) {
        case 'docs':
            return '(stories)';
        case 'chromatic':
            return '(visual)';
        default:
            return '(stories|visual)';
    }
};
const includedStories = storiesToInclude();
const includedPackages = `(${storybookPackages})`;
const staticDirs = ['static/', '../node_modules/@sap-theming'];
const storybookAddons = [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-a11y"),
    {
        name: getAbsolutePath("@storybook/addon-docs"),
        options: {
            transcludeMarkdown: true,
            mdxPluginOptions: {
                mdxCompileOptions: {
                    remarkPlugins: [remarkGfm],
                },
            },
        }
    },
    ...(process.env.STORYBOOK_ENV === "docs" ? [] : [getAbsolutePath("@chromatic-com/storybook")])
];
const config: StorybookConfig = {
    // Storybook's inspection overlay serializes style attributes during pointer interaction.
    ...(process.env.CSS_VALIDATION === 'true' ? { features: { highlight: false } } : {}),
    stories: ['../stories/docs/introduction.stories.ts', '../stories/docs/compact-docs.stories.ts', '../stories/docs/skills.stories.ts', `../packages/@${includedPackages}/**/*.@${includedStories}.@(ts|tsx|js|jsx)`, `../stories/**/*.@${includedStories}.@(ts|tsx|js|jsx)`],
    staticDirs: staticDirs,
    addons: storybookAddons,
    ...(process.env.CSS_VALIDATION === 'true' ? {
        previewAnnotations: (entries: string[]) => {
            const target = require.resolve('@storybook/addon-a11y/preview');
            let replaced = false;
            const annotations = entries.map((entry) => {
                // Storybook 11 also supplies resolved addon entries at runtime.
                const path = typeof entry === 'string' ? entry : (entry as { absolute: string }).absolute;
                if (require.resolve(path) !== target) return entry;
                replaced = true;
                return resolve(__dirname, '../tests/css/a11y-preview.ts');
            });
            if (!replaced) throw new Error('CSS validation could not locate the a11y preview annotation: ' + entries.join(', '));
            return annotations;
        }
    } : {}),

    storySorts: [(a, b) => {
        const introductionName = 'Introduction';
        const aIsIntroduction = a.title.includes(introductionName);
        const bIsIntroduction = b.title.includes(introductionName);
        if (aIsIntroduction && bIsIntroduction) {
            return 0;
        }
        if (aIsIntroduction) {
            return -1;
        }
        if (bIsIntroduction) {
            return 1;
        }
        return a.title.localeCompare(b.title);
    }],

    core: {
        disableTelemetry: true,
    },

    experimental_indexers: (indexers) => {
        const createIndex: StorybookIndexer['createIndex'] = async (fileName, opts) => {
            const owner = getOwner({ importPath: './' + relative(process.cwd(), fileName).replace(/\\/g, '/') });
            const code = readFileSync(fileName, { encoding: 'utf-8' });
            return loadCsf(code, {
                ...opts, fileName, makeTitle: (userTitle) => {
                    return owner ? `${owner.title} / ${userTitle}` : userTitle;
                }
            }).parse().indexInputs;
        };

        return [
            {
                test: /(visual|stories)\.(js|ts)$/,
                createIndex
            } satisfies StorybookIndexer,
            ...(indexers || [])
        ];
    },

    typescript: {
        check: false
    },

    async viteFinal(config) {
        return mergeConfig(config, {
            plugins: process.env.CSS_VALIDATION === 'true' ? [cssValidationFixtures()] : [],
            base: process.env.STORYBOOK_BASE_HREF,
            resolve: {
                alias: {
                    'fundamental-styles/storybook': resolve(__dirname, '../packages/storybook/src/index.ts'),
                    'fundamental-styles/storybook/current-package': resolve(__dirname, '../packages/storybook/src/lib/addons/current-package'),
                    'fundamental-styles/configuration': resolve(__dirname, '../packages/configuration/src/index.ts'),
                    'fundamental-styles/doc-ui': resolve(__dirname, '../packages/doc-ui/src/index.ts'),
                    'fundamental-styles/utils': resolve(__dirname, '../packages/utils/src/index.ts'),
                    'theming-preview': resolve(__dirname, '../packages/theming-preview/src/index.js'),
                    '@fundamental-styles/cx': resolve(__dirname, '../packages/cx'),
                    'workspace-plugins': resolve(__dirname, '../packages/workspace-plugins/src/index.ts')
                }
            }
        });
    },

    framework: {
        name: getAbsolutePath("@storybook/html-vite"),
        options: {}
    }
};
export default config;

function getAbsolutePath(value: string): string {
    if (value.startsWith('.') || value.startsWith('/')) {
        // Assume relative/local path
        return resolve(__dirname, value);
    }
    // Assume it's a package
    return dirname(require.resolve(join(value, "package.json")));
}
