import { projects } from '../../projects';
import { PackageConfigInterface } from 'fundamental-styles/storybook';

const themingVariables = {
    sap_fiori_3: () => import('@sap-theming/theming-base-content/content/Base/baseLib/sap_fiori_3/css_variables.css?inline').then((module) => module.default),
    sap_horizon: () => import('@sap-theming/theming-base-content/content/Base/baseLib/sap_horizon/css_variables.css?inline').then((module) => module.default)
};

export const packageConfig: PackageConfigInterface = {
    ...projects['common-css'],
    value: 'common-css',
    themes: projects['common-css'].themes.map((theme) => ({
        id: theme.value,
        name: theme.title,
        loadVariables: themingVariables[theme.value]
    }))
};
