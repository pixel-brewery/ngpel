// #region Imports

import { DestroyRef, Directive, inject, output } from '@angular/core';
import { SelectComponent } from '@pixel-brewery/mosaik-elements-angular';
import { resolveMosaikSelectionValue } from '../../events/resolveMosaikSelectionValue';

// #endregion

/**
 * Reports the selections the person makes on a Mosaik select and ignores those that only mirror
 * its bound value, such as the ones Mosaik emits while it reconciles items or after the host
 * changes the value.
 *
 * @public
 */
@Directive({
    selector: 'mosaik-select[ngpUserSelect]',
})
export class UserSelectDirective {
    // #region Fields

    private readonly _select = inject(SelectComponent);

    // #endregion

    // #region Ctor

    /**
     * Subscribes to the owning Mosaik select for the directive lifetime.
     *
     * @public
     */
    public constructor() {
        const subscription = this._select.selectionChanged.subscribe((value) => {
            const selected = resolveMosaikSelectionValue(value);
            // A selection that only mirrors the bound value came from the host, not the person. The
            // first choice on a select without a value reports `oldValue: null` and still counts.
            if (selected === null || selected === this._select.value()) {
                return;
            }
            this.userSelected.emit(selected);
        });
        inject(DestroyRef).onDestroy(() => subscription.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * Emits user-originated selections.
     *
     * @public
     * @readonly
     */
    public readonly userSelected = output<string>();

    // #endregion
}
