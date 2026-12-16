// #region Imports

import { DOCUMENT } from '@angular/common';
import { DestroyRef, Directive, inject, output } from '@angular/core';

// #endregion

/**
 * Stands in for an overlay scroll lock: a document-level listener that reports the wheel and touch scrolling it
 * receives, per list marked with `data-scroll-list`.
 */
@Directive({
    selector: '[appDocumentScrollLists]',
})
export class DocumentScrollListsDirective {
    // #region Ctor

    /**
     * Listens on the document, in the capture phase, until the directive is destroyed.
     */
    public constructor() {
        const document = inject(DOCUMENT);
        const options: AddEventListenerOptions = { capture: true, passive: true };
        const listener = (event: Event): void => this.onScroll(event);
        document.addEventListener('wheel', listener, options);
        document.addEventListener('touchmove', listener, options);
        inject(DestroyRef).onDestroy(() => {
            document.removeEventListener('wheel', listener, options);
            document.removeEventListener('touchmove', listener, options);
        });
    }

    // #endregion

    // #region Properties

    /**
     * Emits the `data-scroll-list` name of the list a scroll event that reached the document came from.
     */
    public readonly listScrolled = output<string>();

    // #endregion

    // #region Methods

    private onScroll(event: Event): void {
        const list = event.composedPath().find((target): target is HTMLElement => target instanceof HTMLElement && target.dataset['scrollList'] !== undefined);
        const name = list?.dataset['scrollList'];
        if (name !== undefined) {
            this.listScrolled.emit(name);
        }
    }

    // #endregion
}
