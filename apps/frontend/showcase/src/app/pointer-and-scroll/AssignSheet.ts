// #region Imports

import { inject, Injectable } from '@angular/core';
import { SheetService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { AssignSheetView } from './AssignSheetView';
import type { IAssignSheetData } from './IAssignSheetData';

// #endregion

/**
 * Opens the modal assignment sheet of the pointer and scroll page.
 *
 * @remarks
 * Provided by the page View together with the sheet service it uses.
 */
@Injectable()
export class AssignSheet {
    // #region Fields

    private readonly _sheets = inject(SheetService);

    // #endregion

    // #region Methods

    /**
     * Opens the sheet: modal, with a backdrop and a close button, closed neither by Escape nor by a click outside.
     *
     * @param data - The scroll report and the assignment the sheet shares with the page.
     */
    public open(data: IAssignSheetData): void {
        this._sheets.show<IAssignSheetData>(AssignSheetView, {
            data,
            isModal: true,
            hasBackdrop: true,
            closeable: true,
            pressEscapeToClose: false,
            clickOutsideToClose: false,
        });
    }

    // #endregion
}
