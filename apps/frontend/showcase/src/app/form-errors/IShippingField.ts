// #region Imports

import type { IShippingDetails } from './IShippingDetails';

// #endregion

/**
 * How one field of the sample shipping form is presented.
 */
export interface IShippingField {
    /**
     * The model property the field edits.
     */
    readonly key: keyof IShippingDetails;

    /**
     * The field label.
     */
    readonly label: string;

    /**
     * Whether the field must be filled in.
     */
    readonly required: boolean;

    /**
     * Whether the field spans several lines.
     */
    readonly multiline: boolean;
}
