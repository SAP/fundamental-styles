import {PackageConfigInterface} from "fundamental-styles/storybook";

import {projects} from '../../projects';

const themesVariables = {
    sap_horizon: () => import('../styles/theming/sap_horizon.scss?inline').then((module) => module.default),
    sap_horizon_dark: () => import('../styles/theming/sap_horizon_dark.scss?inline').then((module) => module.default),
    sap_horizon_hcb: () => import('../styles/theming/sap_horizon_hcb.scss?inline').then((module) => module.default),
    sap_horizon_hcw: () => import('../styles/theming/sap_horizon_hcw.scss?inline').then((module) => module.default),
    sap_fiori_3: () => import('../styles/theming/sap_fiori_3.scss?inline').then((module) => module.default),
    sap_fiori_3_dark: () => import('../styles/theming/sap_fiori_3_dark.scss?inline').then((module) => module.default),
    sap_fiori_3_light_dark: () => import('../styles/theming/sap_fiori_3_light_dark.scss?inline').then((module) => module.default),
    sap_fiori_3_hcw: () => import('../styles/theming/sap_fiori_3_hcw.scss?inline').then((module) => module.default),
    sap_fiori_3_hcb: () => import('../styles/theming/sap_fiori_3_hcb.scss?inline').then((module) => module.default)
};

export const packageConfig: PackageConfigInterface = {
    ...projects["cx"],
    value: 'cx',
    themes: projects["cx"].themes.map((theme) => {
        return {
            id: theme.value,
            name: theme.title,
            loadVariables: themesVariables[theme.value]
        }
    })
}
