// #region Imports

import { DestroyRef, Directive, ElementRef, inject, input, output } from '@angular/core';
import type { IRowEvent } from './IRowEvent';

// #endregion

const OBSERVED_EVENTS: ReadonlyArray<string> = ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'keydown', 'keyup'];

/**
 * Reports the pointer, mouse and keyboard events that bubble up to a row, as the surrounding handler of a real
 * clickable row would receive them.
 *
 * @remarks
 * The row is no control of its own, so the directive listens to the bubbling events directly.
 */
@Directive({
    selector: '[appRowEvents]',
})
export class RowEventsDirective {
    // #region Ctor

    /**
     * Listens to every observed event on the host until the directive is destroyed.
     */
    public constructor() {
        const host: HTMLElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        const listener = (event: Event): void => this.onEvent(event);
        OBSERVED_EVENTS.forEach((name) => host.addEventListener(name, listener));
        inject(DestroyRef).onDestroy(() => OBSERVED_EVENTS.forEach((name) => host.removeEventListener(name, listener)));
    }

    // #endregion

    // #region Properties

    /**
     * The label of the observed row.
     */
    public readonly row = input.required<string>({ alias: 'appRowEvents' });

    /**
     * Emits every observed event that reached the row.
     */
    public readonly rowEvent = output<IRowEvent>();

    // #endregion

    // #region Methods

    private onEvent(event: Event): void {
        this.rowEvent.emit({
            row: this.row(),
            type: event.type,
            key: event instanceof KeyboardEvent ? event.key : null,
            fromDelete: event.target instanceof Element && event.target.closest('mosaik-button') !== null,
        });
    }

    // #endregion
}
