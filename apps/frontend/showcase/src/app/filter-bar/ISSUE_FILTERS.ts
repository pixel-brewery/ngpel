// #region Imports

import { FilterType, type IFilterDefinition } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The filters of a sample issue list, one of every filter type.
 */
export const ISSUE_FILTERS: ReadonlyArray<IFilterDefinition> = [
    { key: 'search', label: 'Search', type: FilterType.Text, placeholder: 'Title or description' },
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
    { key: 'due', label: 'Due', type: FilterType.DateRange },
    { key: 'created', label: 'Created on', type: FilterType.Date },
    { key: 'assigned', label: 'Assigned to me', type: FilterType.Boolean },
];
