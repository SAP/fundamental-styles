import { getOwner } from '../../../utilities/get-owner.js';
import { sortedProjects } from '../../../utilities/projects.js';
import React, { useState, useEffect } from 'react';
import { ActionList, Button, PopoverProvider } from './storybook-ui.js';
import { PaintBrushIcon } from '@storybook/icons';
import { styled } from 'storybook/theming/emotion';

const ThemeMenu = styled.div(({ theme }) => ({
    boxSizing: 'border-box',
    minWidth: '13rem',
    maxHeight: 'min(20rem, calc(100dvh - 4rem))',
    overflowY: 'auto',
    padding: 4,
    border: `1px solid ${theme.appBorderColor}`,
    borderRadius: theme.appBorderRadius,
    background: theme.background.app,
    boxShadow: '0 0.25rem 1rem rgb(0 0 0 / 18%)'
}));

const Selector = ({ api }) => {
    const [availableThemes, setAvailableThemes] = useState([]);
    const [currentTheme, setCurrentTheme] = useState(null);
    const [globals, setGlobals] = useState(api.getGlobals());
    const [currentStory, setCurrentStory] = useState(() => api.getCurrentStoryData());
    const [currentStoryId, setCurrentStoryId] = useState(() => api.getUrlState()?.storyId);

    const storyProject =
        getOwner(currentStory) ||
        sortedProjects.find(({ storiesSlug }) => currentStoryId?.startsWith(`${storiesSlug}-`));

    useEffect(() => {
        const onGlobalsChanged = () => setGlobals(api.getGlobals());
        const onStoryChanged = () => {
            setCurrentStory(api.getCurrentStoryData());
            setCurrentStoryId(api.getUrlState()?.storyId);
        };

        api.on('globalsUpdated', onGlobalsChanged);
        api.on('storyChanged', onStoryChanged);
        return () => {
            api.off('globalsUpdated', onGlobalsChanged);
            api.off('storyChanged', onStoryChanged);
        };
    }, [api]);

    useEffect(() => {
        setAvailableThemes(storyProject?.themes?.themes || []);
    }, [currentStory, storyProject]);

    useEffect(() => {
        if (storyProject) {
            const themeKey = storyProject.value + '-theme';
            const theme = availableThemes.find((item) => item.value === globals?.[themeKey]);
            if (theme) {
                setCurrentTheme(theme);
            } else {
                const defaultTheme = availableThemes.find((item) => item.value === storyProject.themes?.defaultTheme);
                setCurrentTheme(defaultTheme || null);
            }
        }
    }, [availableThemes, globals, storyProject]);

    if (availableThemes.length === 0) {
        return null;
    }

    const renderThemes = (onHide) =>
        React.createElement(
            ThemeMenu,
            null,
            React.createElement(
                ActionList,
                null,
                availableThemes.map((theme) => {
                    const isActive = theme.value === currentTheme?.value;
                    return React.createElement(
                        ActionList.Item,
                        { active: isActive, key: theme.value },
                        React.createElement(
                            ActionList.Action,
                            {
                                ariaLabel: false,
                                'aria-current': isActive ? 'true' : undefined,
                                onClick: () => {
                                    const themeKey = storyProject?.value + '-theme';
                                    const newGlobals = { ...globals, [themeKey]: theme.value };
                                    api.updateGlobals(newGlobals);
                                    setCurrentTheme(theme);
                                    onHide();
                                }
                            },
                            React.createElement(ActionList.Text, null, theme.title)
                        )
                    );
                })
            )
        );

    return React.createElement(
        React.Fragment,
        null,
        React.createElement(
            PopoverProvider,
            {
                ariaLabel: 'Select theme',
                placement: 'top',
                padding: 0,
                popover: ({ onHide }) => renderThemes(onHide)
            },
            React.createElement(
                Button,
                {
                    variant: 'ghost',
                    padding: 'small',
                    ariaLabel: currentTheme ? `Theme: ${currentTheme.title}` : 'Select theme',
                    title: currentTheme ? `Theme: ${currentTheme.title}` : 'Select theme'
                },
                React.createElement(PaintBrushIcon),
                React.createElement('span', { style: { marginInlineStart: '0.375rem' } }, 'Theme')
            )
        )
    );
};

export default Selector;
