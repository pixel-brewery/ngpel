// #region Imports

import { inject, Injectable } from '@angular/core';
import { DRAWER_REF } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { Closeable, ViewPresenter } from '@pixel-brewery/presenter-angular';

// #endregion

/**
 * The state of the ticket drawer the rail page opens: its hint and how it closes.
 */
@Injectable()
export class RailDrawerSampleViewPresenter extends Closeable(ViewPresenter) {
    // #region Fields

    private readonly _drawerRef = inject(DRAWER_REF);

    // #endregion

    // #region Properties

    /**
     * Explains what the rail does inside the drawer.
     */
    public get hint(): string {
        return 'Open a panel from the rail: the drawer widens for it and narrows again when you go back.';
    }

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
