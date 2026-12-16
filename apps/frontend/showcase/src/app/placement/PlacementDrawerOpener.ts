// #region Imports

import { inject, Injectable } from '@angular/core';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { PlacementDrawerSampleView } from './PlacementDrawerSampleView';

// #endregion

/**
 * Opens the drawer of the placement page with its exterior preview.
 *
 * @remarks
 * Provided by the page View together with the drawer service it uses.
 */
@Injectable()
export class PlacementDrawerOpener {
    // #region Fields

    private readonly _drawers = inject(DrawerService);

    // #endregion

    // #region Methods

    /**
     * Opens the drawer with its exterior preview.
     *
     * @returns The id of the opened drawer.
     */
    public open(): string {
        return this._drawers.show(PlacementDrawerSampleView, {
            size: { width: '26rem' },
            maxSize: { width: '96vw' },
        }).id;
    }

    // #endregion
}
