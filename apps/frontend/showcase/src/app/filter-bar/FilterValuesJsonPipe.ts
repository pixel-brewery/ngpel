// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import type { FilterValues } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * Shows the value a filter bar emitted as indented JSON, or `null` before it emitted one.
 */
@Pipe({ name: 'appFilterValuesJson' })
export class FilterValuesJsonPipe implements PipeTransform {
    // #region Methods

    /**
     * Serializes the filter values.
     *
     * @param value - The last emitted filter values.
     * @returns The values as JSON indented by four spaces.
     */
    public transform(value: FilterValues | undefined): string {
        return value === undefined ? 'null' : JSON.stringify(value, null, 4);
    }

    // #endregion
}
