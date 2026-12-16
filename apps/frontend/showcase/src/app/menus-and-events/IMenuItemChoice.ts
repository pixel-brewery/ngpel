/**
 * A menu item chosen in one of the rows of the menus and events page.
 */
export interface IMenuItemChoice {
    /**
     * The label of the row whose menu reported the item.
     */
    readonly row: string;

    /**
     * The label of the chosen item, for example `Move to Done`.
     */
    readonly item: string;
}
