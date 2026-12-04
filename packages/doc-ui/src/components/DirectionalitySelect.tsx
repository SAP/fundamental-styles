import { SAPContext } from '../contexts/SAPContext';
import { useContext, useMemo } from 'react';
import { ActionList, Button, PopoverProvider } from 'storybook/internal/components';
import IconButtonLabel from './IconButtonLabel';
import { ParagraphIcon } from '@storybook/icons';

export default () => {
    const sapContext = useContext(SAPContext);
    const currentDirectionality = useMemo(
        () => sapContext.directionalities.find((directionality) => directionality.value === sapContext.directionality),
        [sapContext.directionalities, sapContext.directionality]
    );
    return (
        <PopoverProvider
            ariaLabel="Select directionality"
            placement="top"
            padding={0}
            popover={({ onHide }) => {
                return (
                    <ActionList>
                        {sapContext.directionalities.map((directionality) => {
                            const isActive = directionality.value === sapContext.directionality;
                            return (
                                <ActionList.Item active={isActive} key={directionality.value}>
                                    <ActionList.Action
                                        ariaLabel={false}
                                        aria-current={isActive ? 'true' : undefined}
                                        onClick={() => {
                                            sapContext.setDirectionality(directionality.value);
                                            onHide();
                                        }}
                                    >
                                        <ActionList.Text>{directionality.title}</ActionList.Text>
                                    </ActionList.Action>
                                </ActionList.Item>
                            );
                        })}
                    </ActionList>
                );
            }}
        >
            <Button variant="ghost" padding="small" ariaLabel={currentDirectionality ? false : 'Directionality'}>
                <ParagraphIcon />
                {!!currentDirectionality && <IconButtonLabel>{currentDirectionality.title}</IconButtonLabel>}
            </Button>
        </PopoverProvider>
    );
};
