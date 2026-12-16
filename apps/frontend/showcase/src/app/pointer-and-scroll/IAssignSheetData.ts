// #region Imports

import type { Signal } from '@angular/core';
import type { Command } from '@pixel-brewery/presenter-angular';

// #endregion

/**
 * What the assignment sheet shares with the page that opens it.
 */
export interface IAssignSheetData {
    /**
     * Describes the scroll events the document-level listener of the page received per list.
     */
    readonly wheelReport: Signal<string>;

    /**
     * Assigns the person chosen in a menu of the sheet.
     */
    readonly assignCommand: Command<string>;
}
