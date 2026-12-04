import { SAPContext } from '../contexts/SAPContext';
import { useContext, useMemo } from 'react';
import { ActionList, Button, PopoverProvider } from 'storybook/internal/components';
import IconButtonLabel from './IconButtonLabel';
import { ZoomIcon } from '@storybook/icons';

export default () => {
    const sapContext = useContext(SAPContext);
    const currentContentDensity = useMemo(
        () => sapContext.contentDensities.find((contentDensity) => contentDensity.value === sapContext.contentDensity),
        [sapContext.contentDensities, sapContext.contentDensity]
    );
    const title = currentContentDensity ? currentContentDensity.title : 'Content Density';

    return (
        <PopoverProvider
            ariaLabel="Select content density"
            placement="top"
            padding={0}
            popover={({ onHide }) => {
                return (
                    <ActionList>
                        {sapContext.contentDensities.map((density) => {
                            const isActive = density.value === sapContext.contentDensity;
                            return (
                                <ActionList.Item active={isActive} key={density.value}>
                                    <ActionList.Action
                                        ariaLabel={false}
                                        aria-current={isActive ? 'true' : undefined}
                                        onClick={() => {
                                            sapContext.setContentDensity(density.value);
                                            onHide();
                                        }}
                                    >
                                        <ActionList.Text>{density.title}</ActionList.Text>
                                    </ActionList.Action>
                                </ActionList.Item>
                            );
                        })}
                    </ActionList>
                );
            }}
        >
            <Button variant="ghost" padding="small" ariaLabel={false}>
                <ZoomIcon />
                <IconButtonLabel>{title}</IconButtonLabel>
            </Button>
        </PopoverProvider>
    );
};
