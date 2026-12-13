/**
 * One demo page in the navigation of the showcase.
 */
export interface IDemoNavigationItem {
    /**
     * The navigation label of the page.
     */
    readonly label: string;

    /**
     * The navigation group of the page.
     */
    readonly group: string;

    /**
     * The icon name of the page.
     */
    readonly icon: string;

    /**
     * The absolute route path of the page.
     */
    readonly path: string;
}
