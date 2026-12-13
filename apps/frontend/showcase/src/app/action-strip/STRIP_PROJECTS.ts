// #region Imports

import type { IStripProject } from './IStripProject';

// #endregion

/**
 * The projects listed by the action strip samples.
 */
export const STRIP_PROJECTS: ReadonlyArray<IStripProject> = [
    { id: 1, name: 'Spring release', owner: 'Katherine Johnson', status: 'Active', updated: 'Today, 09:40' },
    { id: 2, name: 'Design review', owner: 'Ada Lovelace', status: 'Active', updated: 'Yesterday' },
    { id: 3, name: 'Customer portal', owner: 'Grace Hopper', status: 'Active', updated: 'Monday' },
    { id: 4, name: 'Data migration', owner: 'Alan Turing', status: 'Archived', updated: 'Last month' },
    { id: 5, name: 'Mobile launch', owner: 'Margaret Hamilton', status: 'Active', updated: 'Last week' },
];
