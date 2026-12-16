// #region Imports

import { ElementRef, Pipe, type PipeTransform } from '@angular/core';
import type { MatchWidthSource } from '@pixel-brewery/ngpel-ui';
import type { WidthSourceShape } from './WidthSourceShape';

// #endregion

/**
 * Passes an element to `ngpMatchWidth` in the chosen source shape.
 *
 * @remarks
 * The wrappers are created once per element, so switching the shape back and forth hands the directive the same
 * `ElementRef` and the same holder object again.
 */
@Pipe({ name: 'appWidthSource' })
export class WidthSourcePipe implements PipeTransform {
    // #region Fields

    private _elementRef: ElementRef<HTMLElement> | null = null;
    private _holder: { readonly elementRef: ElementRef<HTMLElement> } | null = null;

    // #endregion

    // #region Methods

    /**
     * Wraps the element in the chosen shape.
     *
     * @param element - The element whose width is matched.
     * @param shape - How the element is passed.
     * @returns The source for `ngpMatchWidth`.
     */
    public transform(element: HTMLElement, shape: WidthSourceShape): MatchWidthSource {
        if (this._elementRef?.nativeElement !== element) {
            const elementRef = new ElementRef(element);
            this._elementRef = elementRef;
            this._holder = { elementRef };
        }
        switch (shape) {
            case 'element':
                return element;
            case 'element-ref':
                return this._elementRef;
            case 'component':
                return this._holder;
            default:
                return null;
        }
    }

    // #endregion
}
