// #region Imports

import type { ISideNavigationGroup } from './ISideNavigationGroup';

// #endregion

/**
 * The groups of the sample application navigation. `route:` entries reach real showcase pages; `cmd:` entries are
 * answered by the command handler of the page.
 */
export const SIDE_NAVIGATION_GROUPS: ReadonlyArray<ISideNavigationGroup> = [
    {
        key: 'workspace',
        label: 'Workspace',
        items: [
            { key: 'overview', label: 'Overview', icon: 'home', handle: 'route:/side-navigation' },
            { key: 'inbox', label: 'Inbox', icon: 'chat', handle: 'cmd:inbox.open', badge: 4 },
            { key: 'projects', label: 'Projects', icon: 'folder', handle: 'cmd:projects.open' },
            { key: 'calendar', label: 'Calendar', icon: 'calendar', handle: 'cmd:calendar.open' },
            { key: 'starred', label: 'Starred', icon: 'star', handle: 'cmd:starred.open' },
        ],
    },
    {
        key: 'library',
        label: 'Library',
        items: [
            { key: 'shared', label: 'Shared with me', icon: 'share', handle: 'cmd:files.shared' },
            { key: 'downloads', label: 'Downloads', icon: 'download', handle: 'cmd:files.downloads' },
            { key: 'archive', label: 'Archive', icon: 'folder-open', handle: 'cmd:files.archive' },
            { key: 'team', label: 'Team', icon: 'person', handle: 'cmd:team.open' },
        ],
    },
    {
        key: 'showcase',
        label: 'Other showcase pages',
        items: [
            { key: 'activity-log', label: 'Activity log', icon: 'clock', handle: 'route:/activity-log' },
            { key: 'pipes', label: 'Pipes', icon: 'text', handle: 'route:/pipes' },
        ],
    },
];
