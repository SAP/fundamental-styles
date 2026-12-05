import React, { useEffect, useRef, useState } from 'react';
import { Button, PopoverProvider } from 'storybook/internal/components';
import { styled } from 'storybook/theming/emotion';
import { contentDensities, directionalities } from './options.js';

const OptionsMenu = styled.div(({ theme }) => ({
    boxSizing: 'border-box',
    display: 'grid',
    gap: '0.75rem',
    minWidth: '15rem',
    padding: '0.875rem',
    border: '1px solid ' + theme.appBorderColor,
    borderRadius: theme.appBorderRadius,
    background: theme.background.app,
    boxShadow: '0 0.25rem 1rem rgb(0 0 0 / 18%)'
}));

const Setting = styled.label(({ theme }) => ({
    display: 'grid',
    gap: '0.375rem',
    color: theme.color.default,
    fontSize: theme.typography.size.s2,
    fontWeight: 600
}));

const Select = styled.select(({ theme }) => ({
    boxSizing: 'border-box',
    width: '100%',
    minHeight: '2rem',
    padding: '0.25rem 0.5rem',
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
        const toolbar = document.querySelector('[data-testid="sb-preview-toolbar"]');
        if (!toolbar) return;

        const updateScrollCue = () => {
            const canScrollRight = toolbar.scrollLeft + toolbar.clientWidth < toolbar.scrollWidth - 1;
            toolbar.toggleAttribute('data-overflow-right', canScrollRight);
        };

        const resizeObserver = new ResizeObserver(updateScrollCue);
        const contentObserver = new MutationObserver(updateScrollCue);
        toolbar.addEventListener('scroll', updateScrollCue, { passive: true });
        window.addEventListener('resize', updateScrollCue);
        resizeObserver.observe(toolbar);
        contentObserver.observe(toolbar, { childList: true, subtree: true });
        updateScrollCue();

        return () => {
            toolbar.removeEventListener('scroll', updateScrollCue);
            window.removeEventListener('resize', updateScrollCue);
            resizeObserver.disconnect();
            contentObserver.disconnect();
        };
    }, []);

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

    const renderMenu = () => (
        <OptionsMenu aria-label="View options">
            <Setting>
                Directionality
                <Select
                    value={globals.directionality || 'ltr'}
                    onChange={(event) => setGlobal('directionality', event.currentTarget.value)}
                >
                    {directionalities.map(({ value, title }) => <option key={value} value={value}>{title}</option>)}
                </Select>
            </Setting>
            <Setting>
                Content density
                <Select
                    value={globals.contentDensity || 'cozy'}
                    onChange={(event) => setGlobal('contentDensity', event.currentTarget.value)}
                >
                    {contentDensities.map(({ value, title }) => <option key={value} value={value}>{title}</option>)}
                </Select>
            </Setting>
        </OptionsMenu>
    );

    return (
        <PopoverProvider ariaLabel="View options" placement="top" padding={0} popover={renderMenu}>
            <Button variant="ghost" padding="small" ariaLabel="View options" title="View options">
                <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20" width="14" height="14">
                    <path d="M3 5h14M3 10h14M3 15h14M7 3v4m6 1v4m-4 1v4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
                </svg>
                <span style={{ marginInlineStart: '0.375rem' }}>View options</span>
            </Button>
        </PopoverProvider>
    );
}
