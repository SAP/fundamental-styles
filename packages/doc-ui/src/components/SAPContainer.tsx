import { DocsContext } from '@storybook/addon-docs/blocks';
import { useContext, useEffect, useState } from 'react';
import { subscribeToGlobalsUpdated, updatePreviewGlobals } from '../storybook-adapter';
import { SAPContext } from '../contexts/SAPContext';
import { contentDensities, directionalities } from 'fundamental-styles/configuration';
import { getPackage } from 'fundamental-styles/utils';

/**
 * Main container which wraps any component in the Storybook Docs view
 * and enriches it with the SAPContext.
 * This component is a single source of truth for the SAPContext.
 */
export const SAPContainer = ({ children }) => {
    const docsContext = useContext(DocsContext);
    const story = docsContext.storyById();
    const storyContext = docsContext.getStoryContext(story);

    const [globals, setGlobals] = useState(storyContext['globals']);
    const storyPackage = getPackage(storyContext);
    const params = { ...globals, ...storyContext['parameters'] };
    const themeValue = storyPackage ? params[`${storyPackage.value}-theme`] || storyPackage.defaultTheme : undefined;
    const directionalityValue = params['directionality'] || 'ltr';
    const contentDensityValue = params['contentDensity'] || 'cozy';

    useEffect(() => {
        return subscribeToGlobalsUpdated(({ globals: updatedGlobals }) => setGlobals(updatedGlobals));
    }, []);

    const setTheme = (theme: string) => {
        if (storyPackage) updatePreviewGlobals({ [`${storyPackage.value}-theme`]: theme });
    };

    const setContentDensity = (contentDensity: string) => {
        updatePreviewGlobals({ contentDensity });
    };

    const setDirectionality = (directionality: string) => {
        updatePreviewGlobals({ directionality });
    };

    return (
        <SAPContext.Provider
            value={{
                storyContext,
                storyPackage,
                theme: themeValue,
                setTheme,
                directionality: directionalityValue,
                setDirectionality,
                contentDensity: contentDensityValue,
                setContentDensity,
                directionalities,
                contentDensities
            }}
        >
            {children}
        </SAPContext.Provider>
    );
};
