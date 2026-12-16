// #region Imports

import type { ImmersiveSessionRailState } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * How the page attaches the rail: through `railOpen` alone (`open`, `removed`) or through an explicit `railState`.
 */
export type RailMode = 'open' | 'removed' | ImmersiveSessionRailState;
