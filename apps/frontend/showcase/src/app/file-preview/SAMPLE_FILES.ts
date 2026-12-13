const LAST_MODIFIED = Date.UTC(2026, 2, 20, 9, 30);

const NOTES = ['Spring release notes', '', '- Faster search', '- A new onboarding tour', '- Scheduled exports'].join('\n');

const SETTINGS = JSON.stringify({ project: 'Spring release', owner: 'Ada Lovelace', reviewers: ['Grace Hopper', 'Alan Turing'], draft: false }, null, 2);

const LOGO =
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">' +
    '<rect width="480" height="320" fill="#1e3a5f"/>' +
    '<circle cx="240" cy="140" r="80" fill="#f59e0b"/>' +
    '<text x="240" y="285" fill="#ffffff" font-family="sans-serif" font-size="32" text-anchor="middle">Spring release</text>' +
    '</svg>';

/**
 * Files generated in code with a fixed modification time: a text note, a JSON settings file and an SVG picture.
 */
export const SAMPLE_FILES: ReadonlyArray<File> = [
    new File([NOTES], 'release-notes.txt', { type: 'text/plain', lastModified: LAST_MODIFIED }),
    new File([SETTINGS], 'settings.json', { type: 'application/json', lastModified: LAST_MODIFIED }),
    new File([LOGO], 'release-logo.svg', { type: 'image/svg+xml', lastModified: LAST_MODIFIED }),
];
