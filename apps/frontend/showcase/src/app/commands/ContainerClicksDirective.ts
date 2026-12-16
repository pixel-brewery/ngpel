// #region Imports

import { DestroyRef, Directive, ElementRef, inject, output } from '@angular/core';

// #endregion

/**
 * Reports the clicks that bubble up to a surrounding container, with whether their default was prevented.
 *
 * @remarks
 * The container is no control of its own; it only observes the clicks of the controls inside it, so the directive
 * listens to the bubbling event directly.
 */
@Directive({
    selector: '[appContainerClicks]',
})
export class ContainerClicksDirective {
    // #region Ctor

    /**
     * Listens to the clicks on the host until the directive is destroyed.
     */
    public constructor() {
        const host: HTMLElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        const listener = (event: Event): void => this.containerClick.emit(event.defaultPrevented);
        host.addEventListener('click', listener);
        inject(DestroyRef).onDestroy(() => host.removeEventListener('click', listener));
    }

    // #endregion

    // #region Properties

    /**
     * Emits `defaultPrevented` of every click that reached the container.
     */
    public readonly containerClick = output<boolean>();

    // #endregion
}
