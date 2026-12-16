// #region Imports

import { Directive, effect, inject, input, untracked } from '@angular/core';
import { CloseDescendantMenusDirective } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * Closes the menus below the `ngpCloseDescendantMenus` host whenever the bound value changes, so a row closes its open
 * menus when it runs its primary action.
 */
@Directive({
    selector: '[ngpCloseDescendantMenus][appCloseMenusOnChange]',
})
export class CloseMenusOnChangeDirective {
    // #region Fields

    private readonly _menus = inject(CloseDescendantMenusDirective, { self: true });

    // #endregion

    // #region Ctor

    /**
     * Closes the menus on every change after the first value.
     */
    public constructor() {
        let previous: unknown = undefined;
        let isFirst = true;
        effect(() => {
            const value = this.trigger();
            if (!isFirst && value !== previous) {
                untracked(() => this._menus.close());
            }
            isFirst = false;
            previous = value;
        });
    }

    // #endregion

    // #region Properties

    /**
     * The value whose change closes the menus, for example how often the row ran its primary action.
     */
    public readonly trigger = input.required<unknown>({ alias: 'appCloseMenusOnChange' });

    // #endregion
}
