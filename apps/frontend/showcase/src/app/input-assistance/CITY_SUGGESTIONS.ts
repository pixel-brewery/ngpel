// #region Imports

import type { ITextSuggestionOption } from '@pixel-brewery/ngpel-ui';

// #endregion

const UNITED_KINGDOM = { key: 'gb', label: 'United Kingdom' };
const GERMANY = { key: 'de', label: 'Germany' };
const FRANCE = { key: 'fr', label: 'France' };
const PORTUGAL = { key: 'pt', label: 'Portugal' };
const ITALY = { key: 'it', label: 'Italy' };

/**
 * The sample cities the address suggestions search, grouped by country.
 */
export const CITY_SUGGESTIONS: ReadonlyArray<ITextSuggestionOption> = [
    { id: 'london', label: 'London', description: 'England', icon: 'location', group: UNITED_KINGDOM },
    { id: 'manchester', label: 'Manchester', description: 'England', icon: 'location', group: UNITED_KINGDOM },
    { id: 'edinburgh', label: 'Edinburgh', description: 'Scotland', icon: 'location', group: UNITED_KINGDOM },
    { id: 'berlin', label: 'Berlin', description: 'Berlin', icon: 'location', group: GERMANY },
    { id: 'munich', label: 'Munich', description: 'Bavaria', icon: 'location', group: GERMANY },
    { id: 'hamburg', label: 'Hamburg', description: 'Hamburg', icon: 'location', group: GERMANY },
    { id: 'paris', label: 'Paris', description: 'Capital region', icon: 'location', group: FRANCE },
    { id: 'lyon', label: 'Lyon', description: 'Southeast France', icon: 'location', group: FRANCE },
    { id: 'marseille', label: 'Marseille', description: 'South coast', icon: 'location', group: FRANCE },
    { id: 'lisbon', label: 'Lisbon', description: 'Lisbon District', icon: 'location', group: PORTUGAL },
    { id: 'porto', label: 'Porto', description: 'Porto District', icon: 'location', group: PORTUGAL },
    { id: 'milan', label: 'Milan', description: 'Lombardy', icon: 'location', group: ITALY },
    { id: 'rome', label: 'Rome', description: 'Lazio', icon: 'location', group: ITALY },
    { id: 'turin', label: 'Turin', description: 'Piedmont', icon: 'location', group: ITALY },
];
