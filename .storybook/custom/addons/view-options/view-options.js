import React, { useEffect, useRef, useState } from 'react';
import { DirectionIcon, RulerIcon } from '@storybook/icons';
import { styled } from 'storybook/theming/emotion';
import { contentDensities, directionalities } from './options.js';

const ToolbarControls = styled.div(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    height: '100%',
    paddingInline: '0.625rem',
    borderInlineStart: `1px solid ${theme.appBorderColor}`
}));

const Setting = styled.label(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    color: theme.color.default,
    fontSize: theme.typography.size.s1,
    fontWeight: 600,
    whiteSpace: 'nowrap',
    '& [data-setting-label]': {
        display: 'inline'
    },
    '& [data-setting-icon]': {
        display: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        '& svg': {
            width: '1rem',
            height: '1rem'
        }
    },
    '@media (max-width: 40rem)': {
        '& [data-setting-label]': {
            display: 'none'
        },
        '& [data-setting-icon]': {
            display: 'inline-flex'
        }
    }
}));

const Select = styled.select(({ theme }) => ({
    boxSizing: 'border-box',
    minHeight: '1.75rem',
    padding: '0.125rem 0.375rem',
    border: '1px solid ' + theme.appBorderColor,
    borderRadius: theme.appBorderRadius,
    background: theme.background.app,
    color: theme.color.default,
    font: 'inherit',
    fontWeight: 400,
    '&:focus-visible': {
        outline: '2px solid ' + theme.color.secondary,
        outlineOffset: 2
    }
}));

const DirectionalitySelect = styled(Select)({
    width: '4.25rem'
});

const DensitySelect = styled(Select)({
    width: '6rem'
});

export function ViewOptions({ api }) {
    const [globals, setGlobals] = useState(() => api.getGlobals());
    const autoCollapsedNav = useRef(window.sessionStorage.getItem('fundamental-styles:auto-collapsed-nav') === 'true');

    useEffect(() => {
        const onGlobalsUpdated = () => setGlobals(api.getGlobals());
        api.on('globalsUpdated', onGlobalsUpdated);
        return () => api.off('globalsUpdated', onGlobalsUpdated);
    }, [api]);

    useEffect(() => {
        let handledDocsStoryId;
        const syncDocsPanel = () => {
            const { viewMode, storyId } = api.getUrlState();
            const docsStoryId = viewMode === 'docs' || storyId?.endsWith('--docs') ? (storyId ?? 'docs') : undefined;

            if (docsStoryId) {
                if (handledDocsStoryId !== docsStoryId && api.getIsPanelShown()) {
                    api.togglePanel(false);
                }
                handledDocsStoryId = docsStoryId;
            } else {
                handledDocsStoryId = undefined;
            }
        };

        syncDocsPanel();
        api.on('storyChanged', syncDocsPanel);
        return () => api.off('storyChanged', syncDocsPanel);
    }, [api]);

    useEffect(() => {
        const compactViewport = window.matchMedia('(max-width: 56.25rem)');
        const syncNavigation = () => {
            if (compactViewport.matches && api.getIsNavShown()) {
                api.toggleNav(false);
                autoCollapsedNav.current = true;
                window.sessionStorage.setItem('fundamental-styles:auto-collapsed-nav', 'true');
            } else if (!compactViewport.matches && autoCollapsedNav.current) {
                if (!api.getIsNavShown()) api.toggleNav(true);
                autoCollapsedNav.current = false;
                window.sessionStorage.removeItem('fundamental-styles:auto-collapsed-nav');
            }
        };

        syncNavigation();
        compactViewport.addEventListener('change', syncNavigation);
        return () => compactViewport.removeEventListener('change', syncNavigation);
    }, [api]);

    const setGlobal = (name, value) => {
        api.updateGlobals({ ...api.getGlobals(), [name]: value });
    };

    return (
        <ToolbarControls role="group" aria-label="Preview settings">
            <Setting>
                <span data-setting-label>Directionality</span>
                <span aria-hidden="true" data-setting-icon title="Directionality">
                    <DirectionIcon />
                </span>
                <DirectionalitySelect
                    aria-label="Directionality"
                    title="Directionality"
                    value={globals.directionality || 'ltr'}
                    onChange={(event) => setGlobal('directionality', event.currentTarget.value)}
                >
                    {directionalities.map(({ value, title }) => (
                        <option key={value} value={value} title={title}>{value.toUpperCase()}</option>
                    ))}
                </DirectionalitySelect>
            </Setting>
            <Setting>
                <span data-setting-label>Content Density</span>
                <span aria-hidden="true" data-setting-icon title="Content Density">
                    <RulerIcon />
                </span>
                <DensitySelect
                    aria-label="Content Density"
                    title="Content Density"
                    value={globals.contentDensity || 'cozy'}
                    onChange={(event) => setGlobal('contentDensity', event.currentTarget.value)}
                >
                    {contentDensities.map(({ value, title }) => <option key={value} value={value}>{title}</option>)}
                </DensitySelect>
            </Setting>
        </ToolbarControls>
    );
}
