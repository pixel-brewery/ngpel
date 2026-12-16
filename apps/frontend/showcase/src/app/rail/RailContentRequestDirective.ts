// #region Imports

import { Directive, effect, inject, input, untracked } from '@angular/core';
import { RailComponent } from '@pixel-brewery/ngpel-ui';
import type { IRailContentRequest } from './IRailContentRequest';

// #endregion

/**
 * Activates the content a page requests on the `ngp-rail` it sits on, the way an action of the rail would.
 */
@Directive({
    selector: 'ngp-rail[appRailContentRequest]',
})
export class RailContentRequestDirective {
    // #region Fields

    private readonly _rail = inject(RailComponent);

    // #endregion

    // #region Ctor

    /**
     * Activates the content of every new request.
     */
    public constructor() {
        effect(() => {
            const request = this.request();
            if (request) {
                untracked(() => this._rail.activateContent(request.target));
            }
        });
    }

    // #endregion

    // #region Properties

    /**
     * The latest content request, or `null` before the page made one.
     */
    public readonly request = input.required<IRailContentRequest | null>({ alias: 'appRailContentRequest' });

    // #endregion
}
