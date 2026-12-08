import type { ITextSuggestionOption } from './ITextSuggestionOption';

/** Results and request state that `InputSuggestionsDirective` shows in its suggestion menu. @internal */
export interface ITextSuggestionMenuState<TOption extends ITextSuggestionOption = ITextSuggestionOption> {
    /** Options in display order. */
    readonly items: ReadonlyArray<TOption>;

    /** Index of the highlighted option. */
    readonly selectedIndex: number;

    /** Whether the source is still resolving results. */
    readonly loading: boolean;

    /** Whether the source failed. */
    readonly error: boolean;
}
