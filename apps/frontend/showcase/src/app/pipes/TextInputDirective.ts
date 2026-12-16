// #region Imports

import { Directive, output } from '@angular/core';

// #endregion

/**
 * Reports the text of a text box every time the person types into it.
 *
 * @remarks
 * Reads the value of the element the `input` event comes from, so the presenter receives the text instead of the event.
 */
@Directive({
    selector: '[appTextInput]',
    host: {
        '(input)': 'onInput($event)',
    },
})
export class TextInputDirective {
    // #region Properties

    /**
     * Emits the current text after every input; an empty text when the value is no string.
     */
    public readonly textInput = output<string>();

    // #endregion

    // #region Methods

    /**
     * Emits the value of the element that raised the input.
     */
    protected onInput(event: Event): void {
        const value = (event.target as { value?: unknown } | null)?.value;
        this.textInput.emit(typeof value === 'string' ? value : '');
    }

    // #endregion
}
