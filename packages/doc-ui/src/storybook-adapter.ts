import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, UPDATE_GLOBALS } from 'storybook/internal/core-events';

export { ActionList, Button, PopoverProvider } from 'storybook/internal/components';

export type StorybookGlobals = Record<string, unknown>;

type GlobalsUpdatedPayload = { globals: StorybookGlobals };
type GlobalsUpdatedListener = (payload: GlobalsUpdatedPayload) => void;

export function subscribeToGlobalsUpdated(listener: GlobalsUpdatedListener) {
    const channel = addons.getChannel();
    channel.on(GLOBALS_UPDATED, listener);
    return () => channel.off(GLOBALS_UPDATED, listener);
}

export function updatePreviewGlobals(globals: StorybookGlobals) {
    addons.getChannel().emit(UPDATE_GLOBALS, { globals });
}
