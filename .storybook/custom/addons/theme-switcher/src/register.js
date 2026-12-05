import { addons, types } from 'storybook/manager-api';
import React from 'react';
import { ADDON_ID, RESOURCES_ADDON_ID } from './constants.js';

const registerTool = (id, title, match, loadComponent) => {
    addons.register(id, (api) => {
        addons.add(id, {
            title,
            type: types.TOOL,
            match,
            render: () => {
                const [Tool, setTool] = React.useState(null);

                React.useEffect(() => {
                    let mounted = true;
                    loadComponent().then((module) => {
                        if (mounted) {
                            setTool(() => module.default);
                        }
                    });

                    return () => {
                        mounted = false;
                    };
                }, [loadComponent]);

                if (!Tool) {
                    return null;
                }

                return React.createElement(Tool, { api });
            }
        });
    });
};

registerTool(
    ADDON_ID,
    ADDON_ID,
    () => true,
    () => import('./containers/Selector.js')
);
registerTool(
    RESOURCES_ADDON_ID,
    'Documentation resources',
    ({ viewMode }) => viewMode === 'docs',
    () => import('./containers/Resources.js')
);
