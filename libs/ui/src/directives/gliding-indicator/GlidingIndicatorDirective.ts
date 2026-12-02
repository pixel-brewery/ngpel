// #region Imports

import { afterRenderEffect, DestroyRef, Directive, ElementRef, inject, input, Renderer2, signal } from '@angular/core';

// #endregion

/**
 * Measures the active descendant of the host, so one shared indicator can glide from the previous to the next one
 * instead of every descendant painting its own.
 *
 * The directive only measures. It writes the box of the active descendant as the custom properties
 * `--ngp-indicator-x`, `--ngp-indicator-y`, `--ngp-indicator-width` and `--ngp-indicator-height` on the host and sets
 * `data-ngp-indicator`. While the indicator appears, `data-ngp-indicator-instant` keeps it from gliding in from
 * nowhere. How the indicator looks and moves belongs to the stylesheet of the component.
 *
 * @public
 */
@Directive({
    selector: '[ngpGlidingIndicator]',
    exportAs: 'ngpGlidingIndicator',
})
export class GlidingIndicatorDirective {
    // #region Fields

    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private readonly _renderer = inject(Renderer2);
    private readonly _resizeVersion = signal(0);
    private readonly _observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => this._resizeVersion.update((version) => version + 1));
    private _observed: HTMLElement | null = null;
    private _isShown = false;
    private _frame: number | null = null;

    // #endregion

    // #region Ctor

    /** Measures again whenever the active descendant, the selector or a size changes. */
    public constructor() {
        this._observer?.observe(this._host);

        afterRenderEffect(() => {
            this.active();
            this._resizeVersion();
            this.measure(this.target());
        });

        inject(DestroyRef).onDestroy(() => {
            this._observer?.disconnect();
            this.cancelFrame();
        });
    }

    // #endregion

    // #region Properties

    /** Identity of the active descendant. The indicator moves when it changes. */
    public readonly active = input<unknown>(null, { alias: 'ngpGlidingIndicator' });

    /** CSS selector of the active descendant inside the host. */
    public readonly target = input('', { alias: 'ngpGlidingIndicatorTarget' });

    // #endregion

    // #region Methods

    private measure(selector: string): void {
        const target = selector ? this._host.querySelector<HTMLElement>(selector) : null;
        this.observe(target);

        if (!target) {
            this._isShown = false;
            this.cancelFrame();
            this._renderer.removeAttribute(this._host, 'data-ngp-indicator');
            this._renderer.removeAttribute(this._host, 'data-ngp-indicator-instant');
            return;
        }

        const hostBox = this._host.getBoundingClientRect();
        const targetBox = target.getBoundingClientRect();
        // The boxes are measured on screen; a surface that scales open is laid out in its own pixels.
        const scaleX = this._host.offsetWidth > 0 && hostBox.width > 0 ? hostBox.width / this._host.offsetWidth : 1;
        const scaleY = this._host.offsetHeight > 0 && hostBox.height > 0 ? hostBox.height / this._host.offsetHeight : 1;

        this.setPixels('x', (targetBox.left - hostBox.left) / scaleX + this._host.scrollLeft - this._host.clientLeft);
        this.setPixels('y', (targetBox.top - hostBox.top) / scaleY + this._host.scrollTop - this._host.clientTop);
        this.setPixels('width', targetBox.width / scaleX);
        this.setPixels('height', targetBox.height / scaleY);

        if (!this._isShown) {
            this._isShown = true;
            this._renderer.setAttribute(this._host, 'data-ngp-indicator-instant', '');
            this.cancelFrame();
            this._frame = requestAnimationFrame(() => {
                this._frame = null;
                this._renderer.removeAttribute(this._host, 'data-ngp-indicator-instant');
            });
        }

        this._renderer.setAttribute(this._host, 'data-ngp-indicator', '');
    }

    /** The active descendant can change its size while the host keeps its own. */
    private observe(target: HTMLElement | null): void {
        if (target === this._observed) {
            return;
        }
        if (this._observed) {
            this._observer?.unobserve(this._observed);
        }
        if (target) {
            this._observer?.observe(target);
        }
        this._observed = target;
    }

    private setPixels(name: 'height' | 'width' | 'x' | 'y', value: number): void {
        this._host.style.setProperty(`--ngp-indicator-${name}`, `${value}px`);
    }

    private cancelFrame(): void {
        if (this._frame !== null) {
            cancelAnimationFrame(this._frame);
            this._frame = null;
        }
    }

    // #endregion
}
