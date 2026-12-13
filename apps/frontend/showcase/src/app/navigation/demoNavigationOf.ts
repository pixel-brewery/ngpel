// #region Imports

import type { Routes } from '@angular/router';
import type { IDemoNavigationItem } from './IDemoNavigationItem';

// #endregion

/**
 * Lists every page of the showcase. A page that declares nothing in its `data.navigation` still appears, under its path,
 * so a new demo can always be reached.
 *
 * @param routes - The routes of the showcase.
 * @returns The pages in the order of the routes; redirects are no pages.
 */
export function demoNavigationOf(routes: Routes): ReadonlyArray<IDemoNavigationItem> {
    return routes
        .filter((route) => route.redirectTo === undefined)
        .map((route) => {
            const path = `/${route.path ?? ''}`;
            const declared = route.data?.['navigation'] as Partial<IDemoNavigationItem> | undefined;
            return { label: path, group: 'Demos', icon: 'text', ...declared, path };
        });
}
