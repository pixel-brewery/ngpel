// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import { FilterBarMode, type ISavedFilter } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * Describes what a saved filter contains: advanced rules, no conditions or the number of its conditions.
 */
@Pipe({ name: 'appSavedFilterSummary' })
export class SavedFilterSummaryPipe implements PipeTransform {
    // #region Methods

    /**
     * Summarizes the values of a saved filter.
     *
     * @param filter - The saved filter.
     * @returns The summary shown below its name.
     */
    public transform(filter: ISavedFilter): string {
        if (filter.values['mode'] === FilterBarMode.Advanced) {
            return 'Advanced rules';
        }
        const count = Object.keys(filter.values).length;
        return count === 0 ? 'No conditions' : `${count} ${count === 1 ? 'condition' : 'conditions'}`;
    }

    // #endregion
}
