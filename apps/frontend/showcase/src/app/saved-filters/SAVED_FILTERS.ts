// #region Imports

import { FilterBarMode, FilterCondition, FilterOperator, type ISavedFilter } from '@pixel-brewery/ngpel-ui';

// #endregion

const CREATED_AT = '2026-03-02T09:00:00.000Z';
const UPDATED_AT = '2026-03-09T16:30:00.000Z';

/**
 * Sample saved filters over the task filters: standard values, nested advanced rules and no values at all.
 */
export const SAVED_FILTERS: ReadonlyArray<ISavedFilter> = [
    {
        id: 'open-bugs',
        name: 'My open bugs',
        values: { status: 'open', labels: ['bug'], assigned: true },
        createdAt: CREATED_AT,
        updatedAt: UPDATED_AT,
    },
    {
        id: 'small-checkout-tasks',
        name: 'Small checkout tasks due in spring',
        values: { search: 'checkout', estimate: 2, due: '2026-04-15' },
        createdAt: CREATED_AT,
        updatedAt: UPDATED_AT,
    },
    {
        id: 'design-or-docs',
        name: 'Design, or unfinished documentation',
        values: {
            mode: FilterBarMode.Advanced,
            root: {
                kind: 'group',
                id: 'root',
                condition: FilterCondition.Or,
                children: [
                    { kind: 'rule', id: 'design', fieldKey: 'labels', operator: FilterOperator.Equals, value: 'design' },
                    {
                        kind: 'group',
                        id: 'documentation',
                        condition: FilterCondition.And,
                        children: [
                            { kind: 'rule', id: 'docs-label', fieldKey: 'labels', operator: FilterOperator.Equals, value: 'documentation' },
                            { kind: 'rule', id: 'not-done', fieldKey: 'status', operator: FilterOperator.NotEquals, value: 'done' },
                            { kind: 'rule', id: 'has-estimate', fieldKey: 'estimate', operator: FilterOperator.IsNotEmpty },
                        ],
                    },
                ],
            },
        },
        createdAt: CREATED_AT,
        updatedAt: UPDATED_AT,
    },
    {
        id: 'everything',
        name: 'Everything',
        values: {},
        createdAt: CREATED_AT,
        updatedAt: UPDATED_AT,
    },
];
