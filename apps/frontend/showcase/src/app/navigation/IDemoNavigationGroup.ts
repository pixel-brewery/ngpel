// #region Imports

import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';

// #endregion

/**
 * One group of the showcase navigation: its header and the pages it links to.
 */
export interface IDemoNavigationGroup {
    readonly header: string;
    readonly links: ReadonlyArray<INavItem>;
}
