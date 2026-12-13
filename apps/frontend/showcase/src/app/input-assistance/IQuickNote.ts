/**
 * A note added through the quick note form of the input assistance page.
 */
export interface IQuickNote {
    /**
     * The stable key of the note.
     */
    readonly id: number;

    /**
     * The note title.
     */
    readonly title: string;

    /**
     * The optional note text, possibly spanning several lines.
     */
    readonly text: string;

    /**
     * The optional reference typed into the field without the submit-on-Enter directive.
     */
    readonly reference: string;
}
