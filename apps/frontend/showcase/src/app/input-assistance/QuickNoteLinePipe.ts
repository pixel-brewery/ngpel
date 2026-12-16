// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import type { IQuickNote } from './IQuickNote';

// #endregion

/**
 * Describes one added quick note: its title, its reference in brackets and its text after a colon.
 */
@Pipe({ name: 'appQuickNoteLine' })
export class QuickNoteLinePipe implements PipeTransform {
    // #region Methods

    /**
     * Joins the parts of the note into one line.
     *
     * @param note - The added note.
     * @returns The line shown for the note.
     */
    public transform(note: IQuickNote): string {
        const reference = note.reference ? ` [${note.reference}]` : '';
        const text = note.text ? `: ${note.text}` : '';
        return `${note.title}${reference}${text}`;
    }

    // #endregion
}
