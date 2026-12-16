// #region Imports

import { inject, Injectable, type Signal } from '@angular/core';
import { SHEET_REF_DATA } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IAssignSheetData } from './IAssignSheetData';
import { PEOPLE } from './PEOPLE';

// #endregion

/**
 * The state of the modal assignment sheet: the people of its menus and the scroll report and assignment it shares with
 * the page.
 */
@Injectable()
export class AssignSheetViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _data = inject<IAssignSheetData>(SHEET_REF_DATA);

    // #endregion

    // #region Properties

    /**
     * The people of the assignment menus.
     */
    public get people(): ReadonlyArray<string> {
        return PEOPLE;
    }

    /**
     * Describes the scroll events the document-level listener of the page received per list.
     */
    public get wheelReport(): Signal<string> {
        return this._data.wheelReport;
    }

    /**
     * Assigns the person chosen in a menu of the sheet.
     */
    public get assignCommand(): Command<string> {
        return this._data.assignCommand;
    }

    // #endregion
}
