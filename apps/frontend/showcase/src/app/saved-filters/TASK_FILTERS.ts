// #region Imports

import { FilterType, type IFilterDefinition } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The filters of a sample task list; the saved filters below use them.
 */
export const TASK_FILTERS: ReadonlyArray<IFilterDefinition> = [
    { key: 'search', label: 'Search', type: FilterType.Text },
    {
        key: 'status',
        label: 'Status',
        type: FilterType.Select,
        options: [
            { label: 'Open', value: 'open' },
            { label: 'In progress', value: 'in-progress' },
            { label: 'Done', value: 'done' },
        ],
    },
    {
        key: 'labels',
        label: 'Labels',
        type: FilterType.MultiSelect,
        options: [
            { label: 'Bug', value: 'bug' },
            { label: 'Design', value: 'design' },
            { label: 'Documentation', value: 'documentation' },
        ],
    },
    { key: 'estimate', label: 'Estimate in days', type: FilterType.Number, integer: true },
    { key: 'due', label: 'Due', type: FilterType.Date },
    { key: 'assigned', label: 'Assigned to me', type: FilterType.Boolean },
];
