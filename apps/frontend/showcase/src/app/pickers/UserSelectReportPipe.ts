// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import { PEOPLE } from './PEOPLE';

// #endregion

/**
 * Describes what `userSelected` reported for one select: how often and which person last.
 */
@Pipe({ name: 'appUserSelectReport' })
export class UserSelectReportPipe implements PipeTransform {
    // #region Methods

    /**
     * Describes the selections the person made.
     *
     * @param picks - How often `userSelected` reported a selection.
     * @param last - The value it reported last.
     * @returns The report shown below the select.
     */
    public transform(picks: number, last: string | undefined): string {
        const name = PEOPLE.find((person) => person.value === last)?.label ?? last;
        return picks === 0
            ? 'userSelected has not reported a selection yet.'
            : `userSelected reported ${picks} ${picks === 1 ? 'selection' : 'selections'}, last "${name}".`;
    }

    // #endregion
}
