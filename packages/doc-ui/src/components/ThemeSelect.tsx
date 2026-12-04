import { useContext } from 'react';
import { SAPContext } from '../contexts/SAPContext';
import { ActionList, Button, PopoverProvider } from 'storybook/internal/components';
import { PaintBrushIcon } from '@storybook/icons';
import { IfBlock } from './IfBlock';
import IconButtonLabel from './IconButtonLabel';
import { packageValueToPackageThemesMapMap } from 'fundamental-styles/configuration';

export default () => {
    const sapContext = useContext(SAPContext);
    const currentTheme = packageValueToPackageThemesMapMap
        .get(sapContext.storyPackage?.value || '')
        ?.get(sapContext.theme || '');

    return (
        <PopoverProvider
            ariaLabel="Select theme"
            placement="top"
            padding={0}
            popover={({ onHide }) => (
                <ActionList>
                    {(sapContext.storyPackage?.themes || []).map((theme) => {
                        const isActive = theme.id === sapContext.theme;
                        return (
                            <ActionList.Item active={isActive} key={theme.id}>
                                <ActionList.Action
                                    ariaLabel={false}
                                    aria-current={isActive ? 'true' : undefined}
                                    onClick={() => {
                                        sapContext.setTheme(theme.id);
                                        onHide();
                                    }}
                                >
                                    <ActionList.Text>{theme.name}</ActionList.Text>
                                </ActionList.Action>
                            </ActionList.Item>
                        );
                    })}
                </ActionList>
            )}
        >
            <Button
                variant="ghost"
                padding="small"
                disabled={false}
                ariaLabel={currentTheme ? false : 'Theme selector'}
            >
                <PaintBrushIcon />
                <IfBlock condition={!!sapContext.theme}>
                    <IconButtonLabel>{currentTheme?.name}</IconButtonLabel>
                </IfBlock>
            </Button>
        </PopoverProvider>
    );
};
