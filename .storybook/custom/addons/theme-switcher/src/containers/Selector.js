import { getOwner } from '../../../utilities/get-owner.js';
import IconButtonLabel from './IconButtonLabel.js';
import React, { useState, useEffect } from 'react';
import { ActionList, Button, PopoverProvider } from 'storybook/internal/components';
import { PaintBrushIcon } from '@storybook/icons';

const Selector = ({ api }) => {
    const [availableThemes, setAvailableThemes] = useState([]);
    const [currentTheme, setCurrentTheme] = useState(null);
    const [globals, setGlobals] = useState(api.getGlobals());
    const [currentStory, setCurrentStory] = useState(api.getCurrentStoryData());

    const storyProject = getOwner(currentStory);

    useEffect(() => {
        const onGlobalsChanged = () => {
            setGlobals(api.getGlobals());
        };

        const onStoryChanged = () => {
            setCurrentStory(api.getCurrentStoryData());
        };

        api.on('globalsUpdated', onGlobalsChanged);
        api.on('storyChanged', onStoryChanged);

        return () => {
            api.off('globalsUpdated', onGlobalsChanged);
            api.off('storyChanged', onStoryChanged);
        };
    }, [api]);

    useEffect(() => {
        if (currentStory && storyProject?.themes) {
            setAvailableThemes(storyProject.themes.themes || []);
        }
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

    const renderThemes = (onHide) =>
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
                    disabled: availableThemes.length === 0,
                    variant: 'ghost',
                    padding: 'small',
                    ariaLabel: currentTheme ? false : 'Theme selector'
                },
                React.createElement(PaintBrushIcon),
                currentTheme
                    ? React.createElement(IconButtonLabel, null, currentTheme.title)
                    : React.createElement(React.Fragment)
            )
        )
    );
};

export default Selector;
