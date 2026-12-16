// #region Imports

import { Directive } from '@angular/core';

// #endregion

/**
 * Supplies a `presenterCommandParameterFromEvent` mapper that derives the parameter of a click command from the click:
 * whether Shift was held.
 *
 * @example
 * ```html
 * <mosaik-button appShiftKeyOfEvent #shift="appShiftKeyOfEvent" [presenterCommand]="{ click: archive }" [presenterCommandParameterFromEvent]="shift.read" />
 * ```
 */
@Directive({
    selector: '[appShiftKeyOfEvent]',
    exportAs: 'appShiftKeyOfEvent',
})
export class ShiftKeyOfEventDirective {
    // #region Properties

    /**
     * Reads whether Shift was held during a mouse event; `false` for any other event.
     */
    public readonly read = (event: unknown): boolean => event instanceof MouseEvent && event.shiftKey;

    // #endregion
}
