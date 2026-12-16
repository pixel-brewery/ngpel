// #region Imports

import { inject, Injectable } from '@angular/core';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { RailDrawerSampleView } from './RailDrawerSampleView';

// #endregion

/**
 * Opens the ticket drawer of the rail page.
 *
 * @remarks
 * Provided by the page View together with the drawer service it uses.
 */
@Injectable()
export class RailDrawerOpener {
    // #region Fields

    private readonly _drawers = inject(DrawerService);

    // #endregion

    // #region Methods

    /**
     * Opens the ticket drawer with its rail.
     *
     * @returns The id of the opened drawer.
     */
    public open(): string {
        return this._drawers.show(RailDrawerSampleView, {
            size: { width: '28rem' },
            maxSize: { width: '96vw' },
        }).id;
    }

    // #endregion
}
