import React from 'react';
import { Button, PopoverProvider } from './storybook-ui.js';
import { GithubIcon, TimeIcon } from '@storybook/icons';
import { styled } from 'storybook/theming/emotion';
import lernaJson from '../../../../../../lerna.json';
import { previousVersions } from '../../../../../../packages/configuration/src/lib/previous-versions.ts';

const ResourcesMenu = styled.div(({ theme }) => ({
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

const MenuSectionHeading = styled.div(({ theme }) => ({
    padding: '0.375rem 0.625rem',
    color: theme.color.medium,
    fontSize: theme.typography.size.s1,
    fontWeight: theme.typography.weight.bold
}));

const ResourceLink = styled.a(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.375rem 0.625rem',
    borderRadius: theme.appBorderRadius,
    color: theme.color.default,
    fontSize: theme.typography.size.s1,
    textDecoration: 'none',
    '&:hover': {
        background: theme.background.hoverable
    },
    '&:focus-visible': {
        outline: `2px solid ${theme.color.secondary}`,
        outlineOffset: '-2px'
    }
}));

const VersionLabel = styled.span(({ theme }) => ({
    marginInlineStart: 'auto',
    color: theme.color.medium,
    fontSize: theme.typography.size.s1
}));

const Resources = () => {
    const version = lernaJson.version;
    const githubUrl = `https://github.com/SAP/fundamental-styles/tree/v${version}`;

    const renderResources = (onHide) => (
        <ResourcesMenu>
            <MenuSectionHeading>GitHub source</MenuSectionHeading>
            <ResourceLink href={githubUrl} onClick={onHide} rel="noopener noreferrer" target="_blank">
                <GithubIcon />
                <span>Current release</span>
                <VersionLabel>{`v${version}`}</VersionLabel>
            </ResourceLink>
            <MenuSectionHeading>Previous versions</MenuSectionHeading>
            {previousVersions.map(({ url, version: previousVersion }) => (
                <ResourceLink
                    href={url}
                    key={previousVersion}
                    onClick={onHide}
                    rel="noopener noreferrer"
                    target="_blank"
                >
                    {previousVersion}
                </ResourceLink>
            ))}
        </ResourcesMenu>
    );

    return (
        <PopoverProvider
            ariaLabel="Versions"
            placement="top"
            padding={0}
            popover={({ onHide }) => renderResources(onHide)}
        >
            <Button variant="ghost" padding="small" ariaLabel="Versions" title="Versions">
                <TimeIcon />
                <span>Versions</span>
            </Button>
        </PopoverProvider>
    );
};

export default Resources;
