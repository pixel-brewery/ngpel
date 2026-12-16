// #region Imports

import { Directive, ElementRef, inject } from '@angular/core';

// #endregion

/**
 * Reads the current text value of its host, a Mosaik text box, search box or code editor.
 *
 * @remarks
 * Lets a template hand the typed text to a presenter command without the presenter reading the DOM.
 *
 * @example
 * ```html
 * <mosaik-textbox appHostValue #title="appHostValue" (input)="presenter.changeTitleCommand.execute(title.read())" />
 * ```
 */
@Directive({
    selector: '[appHostValue]',
    exportAs: 'appHostValue',
})
export class HostValueDirective {
    // #region Fields

    private readonly _elementRef: ElementRef<HTMLElement & { readonly value?: unknown }> = inject(ElementRef);

    // #endregion

    // #region Methods

    /**
     * Returns the text value of the host, or an empty string when it holds none.
     *
     * @returns The current value.
     */
    public read(): string {
        const value = this._elementRef.nativeElement.value;
        return typeof value === 'string' ? value : '';
    }

    // #endregion
}
