// #region Imports

import type { IPickerProject } from './IPickerProject';

// #endregion

/**
 * The projects the sample picker offers before anything is created.
 */
export const PICKER_PROJECTS: ReadonlyArray<IPickerProject> = [
    { id: 'spring-release', name: 'Spring release', owner: 'Ada Lovelace' },
    { id: 'search-ranking', name: 'Search ranking', owner: 'Grace Hopper' },
    { id: 'onboarding-tour', name: 'Onboarding tour', owner: 'Katherine Johnson' },
    { id: 'billing', name: 'Billing and invoices', owner: 'Alan Turing' },
    { id: 'mobile-layout', name: 'Mobile layout', owner: 'Margaret Hamilton' },
    { id: 'legacy-importer', name: 'Legacy importer', owner: 'Alan Turing' },
    { id: 'accessibility-audit', name: 'Accessibility audit', owner: 'Grace Hopper' },
];
