/**
 * A Markdown source the markdown demo can load into its editor.
 */
export interface IMarkdownSample {
    /**
     * The stable key of the sample.
     */
    readonly id: string;

    /**
     * The name of the sample in the sample selector.
     */
    readonly label: string;

    /**
     * The Markdown source.
     */
    readonly source: string;
}
