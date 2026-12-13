// #region Imports

import type { ITextSuggestionOption } from '@pixel-brewery/ngpel-ui';

// #endregion

const TEAM = { key: 'team', label: 'Your team' };
const ORGANIZATION = { key: 'organization', label: 'Organization' };

/**
 * The sample people the search box suggests; members of the own team are emphasized.
 */
export const PEOPLE_SUGGESTIONS: ReadonlyArray<ITextSuggestionOption> = [
    { id: 'ada', label: 'Ada Lovelace', description: 'Engineering lead', icon: 'person', tone: 'primary', group: TEAM },
    { id: 'grace', label: 'Grace Hopper', description: 'Compiler team', icon: 'person', tone: 'primary', group: TEAM },
    { id: 'alan', label: 'Alan Turing', description: 'Research', icon: 'person', group: ORGANIZATION },
    { id: 'katherine', label: 'Katherine Johnson', description: 'Flight analysis', icon: 'person', group: ORGANIZATION },
    { id: 'margaret', label: 'Margaret Hamilton', description: 'Onboard software', icon: 'person', tone: 'primary', group: TEAM },
    { id: 'dorothy', label: 'Dorothy Vaughan', description: 'Computing section', icon: 'person', group: ORGANIZATION },
    { id: 'mary', label: 'Mary Jackson', description: 'Aerospace engineering', icon: 'person', group: ORGANIZATION },
    { id: 'frances', label: 'Frances Allen', description: 'Compiler optimization', icon: 'person', group: ORGANIZATION },
];
