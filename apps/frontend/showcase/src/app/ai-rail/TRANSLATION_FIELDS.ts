// #region Imports

import type { IAiRailChoiceConfigurationField } from '@pixel-brewery/ngpel-ui';

// #endregion

const LANGUAGES: IAiRailChoiceConfigurationField['options'] = [
    { label: 'English', value: 'en' },
    { label: 'German', value: 'de' },
    { label: 'Dutch', value: 'nl' },
    { label: 'French', value: 'fr' },
];

/**
 * The select fields of the configurable translation choice: two exchangeable languages and a tone.
 */
export const TRANSLATION_FIELDS: ReadonlyArray<IAiRailChoiceConfigurationField> = [
    { key: 'sourceLocale', label: 'From', value: 'en', options: LANGUAGES },
    { key: 'targetLocale', label: 'To', value: 'de', options: LANGUAGES },
    {
        key: 'tone',
        label: 'Tone',
        value: 'neutral',
        showFilter: false,
        options: [
            { label: 'Neutral', value: 'neutral' },
            { label: 'Formal', value: 'formal' },
            { label: 'Friendly', value: 'friendly' },
        ],
    },
];
