import { addons, types } from 'storybook/manager-api';
import React from 'react';
import { ADDON_ID } from './constants.js';
import { ViewOptions } from './view-options.js';

addons.register(ADDON_ID, (api) => {
    addons.add(ADDON_ID, {
        title: 'View options',
        type: types.TOOL,
        match: () => true,
        render: () => React.createElement(ViewOptions, { api })
    });
});
