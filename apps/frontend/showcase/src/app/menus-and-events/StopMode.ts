/**
 * The configurations of the stop-propagation directive the menus and events page can switch between.
 */
export const StopMode = {
    All: 'all',
    Clicks: 'clicks',
    Keyboard: 'keyboard',
    Off: 'off',
} as const;

/**
 * One of the {@link StopMode} values.
 */
export type StopModeValue = (typeof StopMode)[keyof typeof StopMode];
