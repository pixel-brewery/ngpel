// #region Imports

import type { Command } from '@pixel-brewery/presenter-angular';

// #endregion

/**
 * A child command the composite command of the commands page can register, with its label.
 */
export interface ICompositeChild {
    readonly label: string;
    readonly command: Command<unknown>;
}
