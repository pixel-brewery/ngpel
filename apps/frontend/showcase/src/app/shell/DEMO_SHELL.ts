// #region Imports

import { InjectionToken } from '@angular/core';
import { createShell, type Shell } from '@pixel-brewery/mosaik-elements-angular/cdk/shell';

// #endregion

/**
 * The shell of the showcase: its page navigation, which lies over the page on a narrow viewport.
 */
export const DEMO_SHELL = new InjectionToken<Shell<'navigation'>>('DEMO_SHELL', {
    providedIn: 'root',
    factory: () =>
        createShell({
            navigation: {
                defaultOpen: true,
                closeOnNavigation: true,
                storageKeys: { open: 'ngpel-showcase.navigation.open' },
            },
        }),
});
