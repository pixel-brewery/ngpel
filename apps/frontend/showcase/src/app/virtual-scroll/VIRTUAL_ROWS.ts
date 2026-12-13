// #region Imports

import type { IVirtualRow } from './IVirtualRow';

// #endregion

const ROW_COUNT = 1000;

const AUTHORS: ReadonlyArray<string> = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Margaret Hamilton'];

const TOPICS: ReadonlyArray<string> = [
    'Search ranking',
    'Spring release',
    'Onboarding tour',
    'Billing and invoices',
    'Mobile layout',
    'Data import',
    'Release notes',
];

const SENTENCES: ReadonlyArray<string> = [
    'The change is ready for review.',
    'Two reviewers asked for a smaller first step, so the work now lands in three parts that can ship one after another.',
    'Measurements show the new version is faster on large projects.',
    'The team agreed to keep the old behaviour behind a setting for one more release, until every customer has moved to the new flow and the support team has updated its guides.',
    'No action is needed.',
    'Follow-up tasks are on the board.',
];

/**
 * One thousand generated rows whose text length, and therefore height, varies with their position.
 */
export const VIRTUAL_ROWS: ReadonlyArray<IVirtualRow> = Array.from({ length: ROW_COUNT }, (_, index) => {
    const paragraphCount = 1 + ((index * 7) % 4);
    return {
        key: `row-${index + 1}`,
        number: index + 1,
        title: `${TOPICS[index % TOPICS.length] ?? ''} update ${index + 1}`,
        author: AUTHORS[(index * 3) % AUTHORS.length] ?? '',
        paragraphs: Array.from({ length: paragraphCount }, (__, paragraph) => SENTENCES[(index + paragraph * 5) % SENTENCES.length] ?? ''),
        details: `Details of update ${index + 1}: ${SENTENCES[(index * 11) % SENTENCES.length] ?? ''} ${SENTENCES[(index * 13 + 3) % SENTENCES.length] ?? ''}`,
    };
});
