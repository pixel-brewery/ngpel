/** One level of a page path. The last level names the current page. @public */
export interface IPagePathLevel {
    /** Display label supplied by the feature. */
    readonly label: string;
    /** Navigates to this parent level; a level without it is shown as plain text. */
    readonly navigate?: (() => void) | null;
    /** Keeps a navigable parent level visible but unavailable. */
    readonly disabled?: boolean;
}
