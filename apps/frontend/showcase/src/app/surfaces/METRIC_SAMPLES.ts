// #region Imports

import type { IMetricSample } from './IMetricSample';

// #endregion

/**
 * The key figures of the Spring release report, from no change to tens of thousands, including negative values.
 */
export const METRIC_SAMPLES: ReadonlyArray<IMetricSample> = [
    { id: 'blocked', label: 'Blocked tasks', value: 0 },
    { id: 'releases', label: 'Releases this month', value: 7 },
    { id: 'reviews', label: 'Open reviews', value: 42 },
    { id: 'refunds', label: 'Refunds', value: -380 },
    { id: 'tickets', label: 'Closed tickets', value: 2400 },
    { id: 'visits', label: 'Weekly visits', value: 18000 },
    { id: 'loss', label: 'Change in backlog', value: -95000 },
];
