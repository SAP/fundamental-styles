import {PackageConfigInterface} from "fundamental-styles/storybook";

import {projects} from '../../projects';

const themesVariables = {
    sap_horizon: () => import('./theming/sap_horizon.scss?inline').then((module) => module.default),
    sap_horizon_set: () => import('./theming/sap_horizon_set.scss?inline').then((module) => module.default),
    sap_horizon_dark: () => import('./theming/sap_horizon_dark.scss?inline').then((module) => module.default),
    sap_horizon_hcb: () => import('./theming/sap_horizon_hcb.scss?inline').then((module) => module.default),
    sap_horizon_hcw: () => import('./theming/sap_horizon_hcw.scss?inline').then((module) => module.default),
    sap_fiori_3: () => import('./theming/sap_fiori_3.scss?inline').then((module) => module.default),
    sap_fiori_3_set: () => import('./theming/sap_fiori_3_set.scss?inline').then((module) => module.default),
    sap_belize: () => import('./theming/sap_belize.scss?inline').then((module) => module.default),
    sap_belize_hcb: () => import('./theming/sap_belize_hcb.scss?inline').then((module) => module.default),
    sap_belize_hcw: () => import('./theming/sap_belize_hcw.scss?inline').then((module) => module.default),
    sap_belize_plus: () => import('./theming/sap_belize_plus.scss?inline').then((module) => module.default),
    sap_fiori_3_dark: () => import('./theming/sap_fiori_3_dark.scss?inline').then((module) => module.default),
    sap_fiori_3_light_dark: () => import('./theming/sap_fiori_3_light_dark.scss?inline').then((module) => module.default),
    sap_fiori_3_hcw: () => import('./theming/sap_fiori_3_hcw.scss?inline').then((module) => module.default),
    sap_fiori_3_hcb: () => import('./theming/sap_fiori_3_hcb.scss?inline').then((module) => module.default)
};

export const packageConfig: PackageConfigInterface = {
    ...projects["styles"],
    value: 'styles',
    themes: projects["styles"].themes.map((theme) => {
        return {
            id: theme.value,
            name: theme.title,
            loadVariables: themesVariables[theme.value]
        }
    })
}
