/**
 * A field of the review panel that a focus request can address.
 */
export interface IFocusField {
    /**
     * The focus key in the field's `data-focus-target` marker.
     */
    readonly key: string;

    /**
     * The field label.
     */
    readonly label: string;

    /**
     * The message a server could have answered for the field.
     */
    readonly serverMessage: string;
}
