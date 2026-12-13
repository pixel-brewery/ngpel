// #region Imports

import { contentChildren, Directive } from '@angular/core';
import { DropDownButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/drop-down-button';

// #endregion

/**
 * Closes the Mosaik drop-down menus inside its host, so a contextual menu does not stay open over a
 * collection row while the row runs its primary action.
 *
 * The menus close on purpose, the way a person dismisses them: a menu with `dropDownStaysOpen`
 * closes as well.
 *
 * @example
 * ```html
 * <div ngpCloseDescendantMenus #menus="ngpCloseDescendantMenus" (click)="menus.close(); open(row)">
 *     <mosaik-drop-down-button label="Actions">…</mosaik-drop-down-button>
 * </div>
 * ```
 *
 * @public
 */
@Directive({
    selector: '[ngpCloseDescendantMenus]',
    exportAs: 'ngpCloseDescendantMenus',
})
export class CloseDescendantMenusDirective {
    // #region Fields

    private readonly _menus = contentChildren(DropDownButtonComponent, { descendants: true });

    // #endregion

    // #region Methods

    /**
     * Closes every open drop-down menu inside the host.
     *
     * @public
     */
    public close(): void {
        for (const menu of this._menus()) {
            const element = menu.elementRef.nativeElement;
            if (element.isDropDownOpen) {
                element.isDropDownOpen = false;
            }
        }
    }

    // #endregion
}
