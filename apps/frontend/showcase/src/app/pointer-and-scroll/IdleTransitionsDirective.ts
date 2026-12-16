// #region Imports

import { Directive, effect, inject, output, untracked } from '@angular/core';
import { PointerIdleDirective } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * Reports every transition of the `ngpPointerIdle` directive on the same element.
 */
@Directive({
    selector: '[ngpPointerIdle][appIdleTransitions]',
})
export class IdleTransitionsDirective {
    // #region Fields

    private readonly _idle = inject(PointerIdleDirective, { self: true });

    // #endregion

    // #region Ctor

    /**
     * Follows the idle state, which starts as active.
     */
    public constructor() {
        let wasIdle = false;
        effect(() => {
            const isIdle = this._idle.isIdle();
            if (isIdle !== wasIdle) {
                wasIdle = isIdle;
                untracked(() => this.idleChange.emit(isIdle));
            }
        });
    }

    // #endregion

    // #region Properties

    /**
     * Emits `true` when the host became idle and `false` when it became active again.
     */
    public readonly idleChange = output<boolean>();

    // #endregion
}
