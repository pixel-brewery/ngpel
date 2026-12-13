// #region Imports

import type { AudioSignalQuality } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * Classifies a normalized input level as the technical signal quality the indicator shows.
 *
 * @param level The normalized level, from zero to one.
 * @returns The signal quality of the level.
 */
export function qualityOfLevel(level: number): AudioSignalQuality {
    if (level < 0.05) {
        return 'no-signal';
    }
    if (level < 0.2) {
        return 'poor';
    }
    if (level < 0.45) {
        return 'fair';
    }
    return level < 0.95 ? 'good' : 'clipping';
}
