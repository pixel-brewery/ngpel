// #region Imports

import type { IFocusField } from './IFocusField';

// #endregion

/**
 * The fields of the review panel in display order.
 */
export const FOCUS_FIELDS: ReadonlyArray<IFocusField> = [
    { key: 'project', label: 'Project name', serverMessage: 'A project with this name already exists.' },
    { key: 'owner', label: 'Owner', serverMessage: 'Ada Lovelace has left the team.' },
    { key: 'budget', label: 'Budget', serverMessage: 'The budget exceeds the approved limit.' },
    { key: 'start', label: 'Start date', serverMessage: 'The start lies in a frozen period.' },
    { key: 'deadline', label: 'Deadline', serverMessage: 'The deadline lies before the start.' },
    { key: 'reviewer', label: 'Reviewer', serverMessage: 'The reviewer must differ from the owner.' },
    { key: 'description', label: 'Description', serverMessage: 'The description is too short.' },
];
