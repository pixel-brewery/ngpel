// #region Imports

import { Injectable, signal } from '@angular/core';

// #endregion

/**
 * Remembers the last `cmd:` handle the navigation of the side navigation page executed.
 */
@Injectable()
export class SideNavigationCommandLog {
    // #region Fields

    private readonly _last = signal<string | null>(null);

    // #endregion

    // #region Properties

    /**
     * The raw handle of the last executed command, or `null` before the first one.
     */
    public readonly last = this._last.asReadonly();

    // #endregion

    // #region Methods

    /**
     * Records an executed command.
     *
     * @param handle The raw handle of the command.
     */
    public record(handle: string): void {
        this._last.set(handle);
    }

    // #endregion
}
