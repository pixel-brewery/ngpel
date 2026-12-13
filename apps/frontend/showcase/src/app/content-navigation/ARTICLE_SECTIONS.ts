// #region Imports

import type { IArticleSection } from './IArticleSection';

// #endregion

/**
 * The sample article of the content navigation page: a release handbook long enough to scroll through.
 */
export const ARTICLE_SECTIONS: ReadonlyArray<IArticleSection> = [
    {
        anchor: { id: 'overview', label: 'Overview', level: 1 },
        paragraphs: [
            'This handbook describes how the team prepares, tests and ships the spring release. It is written for everyone who contributes a change, reviews one or talks to customers about what is coming.',
            'Katherine Johnson owns the schedule and decides when a milestone is reached. Margaret Hamilton leads the review of every change that touches data export, because that part of the product has the strictest guarantees.',
            'Read the sections in order the first time. Later, use the outline beside the text to jump straight to the part you need.',
        ],
        seeAlso: 'timeline',
    },
    {
        anchor: { id: 'scope', label: 'Scope of the release', level: 2 },
        paragraphs: [
            'The release contains the new reporting module, the redesigned settings pages and a faster export for large workspaces. Nothing else is planned, and new requests wait for the summer release.',
            'Each item has a single owner who keeps its description current and answers questions about it. When an item is at risk, its owner says so early instead of hoping to catch up.',
        ],
    },
    {
        anchor: { id: 'timeline', label: 'Timeline', level: 1 },
        paragraphs: [
            'Planning closes in the first week. Development runs for six weeks, followed by two weeks of stabilization and one week of gradual rollout.',
            'The dates are published in the shared calendar. If a date moves, the calendar changes first and the announcement follows the same day.',
            'Every Monday the owners meet for fifteen minutes to compare progress with the plan. The meeting has no slides; the board is the agenda.',
        ],
    },
    {
        anchor: { id: 'freeze', label: 'Feature freeze', level: 2 },
        paragraphs: [
            'Feature freeze starts two weeks before the release. From then on only fixes for confirmed defects are merged, and each one gets a short note in the release log.',
            'A change that is not finished at the freeze moves to the next release. Splitting it into a smaller part that can still ship is welcome, but only if the smaller part is useful on its own.',
        ],
        seeAlso: 'testing',
    },
    {
        anchor: { id: 'testing', label: 'Testing', level: 1 },
        paragraphs: [
            'Automated checks run on every change. The release candidate additionally goes through a manual pass that follows the checklist of the previous release, updated with the new features.',
            'Grace Hopper coordinates the manual pass. Testers record every finding as an issue with steps to reproduce it, the expected and the actual behavior.',
            'A defect that blocks the release is fixed before anything else. A defect that does not block it is scheduled like any other work.',
        ],
    },
    {
        anchor: { id: 'performance', label: 'Performance checks', level: 2 },
        paragraphs: [
            'The export is measured with the largest sample workspace before and after each change. A change that makes it slower than the previous release needs an explanation before it is merged.',
            'Alan Turing maintains the measurement scripts and publishes the results next to the release log.',
        ],
    },
    {
        anchor: { id: 'rollout', label: 'Rollout plan', level: 1 },
        paragraphs: [
            'The release reaches one percent of workspaces on the first day, ten percent on the third and everyone at the end of the week, as long as the error rate stays at the level of the previous release.',
            'The rollout can be paused at any step. Pausing needs no meeting: whoever sees a problem pauses first and explains afterwards.',
            'Support receives the release notes two days before the first step, so they can answer questions from the first customer on.',
        ],
        seeAlso: 'communication',
    },
    {
        anchor: { id: 'communication', label: 'Communication', level: 1 },
        paragraphs: [
            'The announcement is written together with the release notes and reviewed by the owner of each item. It names what changes for customers, not how it was built.',
            'Ada Lovelace edits the final text. Screenshots are taken from the release candidate so they match what customers will see.',
        ],
    },
    {
        anchor: { id: 'retrospective', label: 'Retrospective', level: 1 },
        paragraphs: [
            'One week after the rollout the team meets to look back. Everyone brings one thing that worked and one thing to change.',
            'The results go into this handbook. A handbook that does not change after a release was probably not read.',
            'The retrospective ends with the owner of the next release, so the lessons have someone to carry them forward.',
        ],
        seeAlso: 'overview',
    },
];
