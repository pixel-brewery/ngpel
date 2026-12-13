// #region Imports

import { Injectable, signal } from '@angular/core';

// #endregion

/**
 * Remembers the last `cmd:` and `ext:` handles the links page executed and whether external links really open.
 */
@Injectable()
export class LinksCommandLog {
    // #region Fields

    private readonly _last = signal<string | null>(null);

    // #endregion

    // #region Properties

    /**
     * The raw handle executed last, or `null` before the first one.
     */
    public readonly last = this._last.asReadonly();

    /**
     * Whether an `ext:` handle opens its address in a new tab besides being recorded.
     */
    public readonly openExternal = signal(false);

    // #endregion

    // #region Methods

    /**
     * Records an executed handle.
     *
     * @param handle The raw handle.
     */
    public record(handle: string): void {
        this._last.set(handle);
    }

    // #endregion
}
