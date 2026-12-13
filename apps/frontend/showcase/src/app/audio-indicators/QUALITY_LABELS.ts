// #region Imports

import type { AudioSignalQuality } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The visible label of each signal quality.
 */
export const QUALITY_LABELS: Readonly<Record<AudioSignalQuality, string>> = {
    good: 'Good signal',
    fair: 'Fair signal',
    poor: 'Weak signal',
    clipping: 'Too loud',
    'no-signal': 'No signal',
    unknown: 'Checking the microphone',
};
