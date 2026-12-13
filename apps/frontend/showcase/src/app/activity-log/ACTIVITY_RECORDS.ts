// #region Imports

import type { IActivityRecord } from './IActivityRecord';

// #endregion

/**
 * The sample activity of a project, newest first.
 */
export const ACTIVITY_RECORDS: ReadonlyArray<IActivityRecord> = [
    { id: 14, actor: 'Ada Lovelace', action: 'moved the task "Release notes" to Done', occurredAt: '2 minutes ago' },
    { id: 13, actor: 'Grace Hopper', action: 'commented on "Search ranking"', occurredAt: '12 minutes ago' },
    { id: 12, actor: 'Alan Turing', action: 'changed the due date of "Search ranking" to Friday', occurredAt: '40 minutes ago' },
    { id: 11, actor: 'Ada Lovelace', action: 'assigned "Onboarding tour" to Katherine Johnson', occurredAt: '1 hour ago' },
    { id: 10, actor: 'Katherine Johnson', action: 'attached two screenshots to "Onboarding tour"', occurredAt: '2 hours ago' },
    { id: 9, actor: 'Grace Hopper', action: 'renamed "Billing" to "Billing and invoices"', occurredAt: '3 hours ago' },
    { id: 8, actor: 'Alan Turing', action: 'created the task "Export to CSV"', occurredAt: 'Yesterday' },
    { id: 7, actor: 'Margaret Hamilton', action: 'closed "Login timeout" as fixed', occurredAt: 'Yesterday' },
    { id: 6, actor: 'Ada Lovelace', action: 'raised the priority of "Login timeout" to High', occurredAt: 'Yesterday' },
    { id: 5, actor: 'Katherine Johnson', action: 'added the label "Design" to "Onboarding tour"', occurredAt: '2 days ago' },
    { id: 4, actor: 'Margaret Hamilton', action: 'created the task "Login timeout"', occurredAt: '3 days ago' },
    { id: 3, actor: 'Grace Hopper', action: 'invited Alan Turing to the project', occurredAt: 'Last week' },
    { id: 2, actor: 'Ada Lovelace', action: 'created the milestone "Spring release"', occurredAt: 'Last week' },
    { id: 1, actor: 'Ada Lovelace', action: 'created the project', occurredAt: 'Last month' },
];
