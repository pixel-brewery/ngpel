// #region Imports

import type { ISavedFilterDrawerResult } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * How the saved filter overlay closed and, when it was saved, with which name and values.
 */
export interface ISavedFilterClose {
    readonly reason: string;
    readonly result?: ISavedFilterDrawerResult;
}
