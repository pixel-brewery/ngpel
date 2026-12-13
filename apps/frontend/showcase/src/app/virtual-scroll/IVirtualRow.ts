/**
 * One row of the virtual scroll demo.
 */
export interface IVirtualRow {
    /**
     * The stable key the strategy measures the row by.
     */
    readonly key: string;

    /**
     * The position of the row in the generated data, starting at one.
     */
    readonly number: number;

    /**
     * The title of the row.
     */
    readonly title: string;

    /**
     * The person who wrote the row.
     */
    readonly author: string;

    /**
     * The paragraphs of the row; their count varies so the rows differ in height.
     */
    readonly paragraphs: ReadonlyArray<string>;

    /**
     * The extra paragraph the row shows when details are expanded.
     */
    readonly details: string;
}
