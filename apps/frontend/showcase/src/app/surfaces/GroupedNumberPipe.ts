// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';

// #endregion

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');

/**
 * Formats a number with English thousands separators, optionally with a leading `+` for positive values.
 */
@Pipe({ name: 'appGroupedNumber' })
export class GroupedNumberPipe implements PipeTransform {
    // #region Methods

    /**
     * Formats the value.
     *
     * @param value - The number to format.
     * @param signed - Whether a positive value gets a leading `+`.
     * @returns The formatted number.
     */
    public transform(value: number, signed = false): string {
        return `${signed && value > 0 ? '+' : ''}${NUMBER_FORMAT.format(value)}`;
    }

    // #endregion
}
