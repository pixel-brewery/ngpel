/**
 * An event that reached one of the observed rows of the menus and events page.
 */
export interface IRowEvent {
    /**
     * The label of the row the event reached.
     */
    readonly row: string;

    /**
     * The type of the event, for example `click` or `keydown`.
     */
    readonly type: string;

    /**
     * The key of a keyboard event, `null` for any other event.
     */
    readonly key: string | null;

    /**
     * Whether the event comes from the Delete button inside the row.
     */
    readonly fromDelete: boolean;
}
