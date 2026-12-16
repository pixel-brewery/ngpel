// #region Imports

import { inject, Injectable } from '@angular/core';
import { DialogService, DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { SavedFilterDrawerComponent, type ISavedFilterDrawerData, type ISavedFilterDrawerResult } from '@pixel-brewery/ngpel-ui';
import type { Observable } from 'rxjs';
import type { ISavedFilterClose } from './ISavedFilterClose';
import type { SavedFilterPresentation } from './SavedFilterPresentation';

// #endregion

/**
 * Opens `ngp-saved-filter-drawer` the way the filter bar opens it, in a drawer or in a dialog.
 *
 * @remarks
 * Provided by the page View, so it reaches the drawer and dialog services its route provides.
 */
@Injectable()
export class SavedFilterOverlay {
    // #region Fields

    private readonly _drawers = inject(DrawerService);
    private readonly _dialogs = inject(DialogService);

    // #endregion

    // #region Methods

    /**
     * Opens the overlay for the given filters and values.
     *
     * @param presentation - Whether the overlay opens as a drawer or a dialog.
     * @param data - The filters and the values to name and review.
     * @returns Emits once when the overlay closes.
     */
    public open(presentation: SavedFilterPresentation, data: ISavedFilterDrawerData): Observable<ISavedFilterClose> {
        const ref =
            presentation === 'dialog'
                ? this._dialogs.show<ISavedFilterDrawerData, ISavedFilterDrawerResult>(SavedFilterDrawerComponent, {
                      data,
                      hasBackdrop: true,
                      backdropStrategy: 'own',
                      clickOutsideToClose: false,
                      pressEscapeToClose: true,
                      size: { width: '32rem' },
                      maxSize: { width: '100vw', height: '100vh' },
                  })
                : this._drawers.show<ISavedFilterDrawerData, ISavedFilterDrawerResult>(SavedFilterDrawerComponent, {
                      data,
                      size: { width: '32rem', height: 'auto' },
                      maxSize: { width: '96vw', height: '96dvh' },
                  });
        return ref.closed;
    }

    // #endregion
}
