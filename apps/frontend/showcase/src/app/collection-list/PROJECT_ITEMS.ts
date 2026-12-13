// #region Imports

import type { IProjectItem } from './IProjectItem';

// #endregion

/**
 * The sample projects, most recently updated first.
 */
export const PROJECT_ITEMS: ReadonlyArray<IProjectItem> = [
    { id: 1, name: 'Spring release', owner: 'Ada Lovelace', status: 'Active', updated: 'Today' },
    { id: 2, name: 'Search ranking', owner: 'Grace Hopper', status: 'Active', updated: 'Yesterday' },
    { id: 3, name: 'Onboarding tour', owner: 'Katherine Johnson', status: 'Paused', updated: '3 days ago' },
    { id: 4, name: 'Billing and invoices', owner: 'Alan Turing', status: 'Active', updated: 'Last week' },
    { id: 5, name: 'Mobile layout', owner: 'Margaret Hamilton', status: 'Paused', updated: 'Last week' },
    { id: 6, name: 'Legacy importer', owner: 'Alan Turing', status: 'Archived', updated: 'Last month' },
];
