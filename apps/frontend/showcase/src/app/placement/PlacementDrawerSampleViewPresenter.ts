// #region Imports

import { inject, Injectable } from '@angular/core';
import { DRAWER_REF } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { Closeable, ViewPresenter } from '@pixel-brewery/presenter-angular';

// #endregion

/**
 * The state of the drawer the placement page opens: how it closes.
 */
@Injectable()
export class PlacementDrawerSampleViewPresenter extends Closeable(ViewPresenter) {
    // #region Fields

    private readonly _drawerRef = inject(DRAWER_REF);

    // #endregion

    // #region Methods

    /**
     * Closes the drawer.
     */
    public override onExecuteClose(): void {
        this._drawerRef.close();
    }

    // #endregion
}
