/**
 * The navigation groups of the showcase pages.
 */
export const DemoGroup = {
    Collections: 'Collections and filters',
    Navigation: 'Navigation and frame',
    Inputs: 'Inputs and forms',
    Media: 'Media and content',
    Ai: 'AI and voice',
    Behavior: 'Behavior',
    Formatting: 'Formatting',
} as const;

/**
 * One of the {@link DemoGroup} values.
 */
export type DemoGroupValue = (typeof DemoGroup)[keyof typeof DemoGroup];
