// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import type { Appearance } from '@pixel-brewery/mosaik-elements-foundation/controls';
import type { IPagePathLevel } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { PageLayoutMode } from './PageLayoutMode';

// #endregion

const PATH_LABELS: ReadonlyArray<string> = ['Workspace', 'Projects', 'Spring release', 'Settings'];
const UNAVAILABLE_LEVEL = 1;

const COMPACT_MODES: ReadonlyArray<{ readonly value: PageLayoutMode; readonly label: string }> = [
    { value: 'wide', label: 'Wide' },
    { value: 'compact', label: 'Compact' },
    { value: 'auto', label: 'Breakpoint' },
];

const MORE_APPEARANCES: ReadonlyArray<{ readonly value: Appearance; readonly label: string }> = [
    { value: 'plain', label: 'Plain' },
    { value: 'outline', label: 'Outline' },
    { value: 'soft', label: 'Soft' },
];

/**
 * The state of the page path page: the declared sample path, the layout of its outlets and the options and actions of
 * the page toolbar.
 */
@Injectable()
export class PagePathPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _lastActivated = signal<string | null>(null);
    private readonly _depth = signal(PATH_LABELS.length);
    private readonly _projectsUnavailable = signal(false);
    private readonly _showLoading = signal(false);
    private readonly _animate = signal(true);
    private readonly _nestedPath = signal(false);
    private readonly _compactMode = signal<PageLayoutMode>('wide');
    private readonly _toolbarMode = signal<PageLayoutMode>('compact');
    private readonly _narrow = signal(true);
    private readonly _moreIconOnly = signal(false);
    private readonly _moreAppearance = signal<Appearance>('plain');
    private readonly _shortPrimary = signal(true);
    private readonly _archiveAllowed = signal(true);
    private readonly _starredOnly = signal(false);
    private readonly _toolbarReport = signal('none');
    private readonly _compact = computed(() => toCompact(this._compactMode()));
    private readonly _toolbarCompact = computed(() => toCompact(this._toolbarMode()));
    private readonly _levels = computed<ReadonlyArray<IPagePathLevel>>(() =>
        PATH_LABELS.slice(0, this._depth()).map((label, index) => ({
            label,
            navigate: () => this.activateLevel(index, label),
            disabled: index === UNAVAILABLE_LEVEL && this._projectsUnavailable(),
        })),
    );
    private readonly _nestedLevels: ReadonlyArray<IPagePathLevel> = [
        { label: 'Spring release', navigate: () => this._nestedPath.set(false) },
        { label: 'Invite people' },
    ];
    private readonly _activation = computed(() => {
        const label = this._lastActivated();
        return label === null ? 'No parent level has been activated yet.' : `${label} was activated.`;
    });
    private readonly _selectDepthCommand = command<number>((depth) => this._depth.set(depth));
    private readonly _selectCompactModeCommand = command<PageLayoutMode>((mode) => this._compactMode.set(mode));
    private readonly _setShowLoadingCommand = command<boolean>((value) => this._showLoading.set(value));
    private readonly _setAnimateCommand = command<boolean>((value) => this._animate.set(value));
    private readonly _setProjectsUnavailableCommand = command<boolean>((value) => this._projectsUnavailable.set(value));
    private readonly _setNestedPathCommand = command<boolean>((value) => this._nestedPath.set(value));
    private readonly _selectToolbarModeCommand = command<PageLayoutMode>((mode) => this._toolbarMode.set(mode));
    private readonly _selectMoreAppearanceCommand = command<Appearance>((appearance) => this._moreAppearance.set(appearance));
    private readonly _setNarrowCommand = command<boolean>((value) => this._narrow.set(value));
    private readonly _setMoreIconOnlyCommand = command<boolean>((value) => this._moreIconOnly.set(value));
    private readonly _setShortPrimaryCommand = command<boolean>((value) => this._shortPrimary.set(value));
    private readonly _setArchiveAllowedCommand = command<boolean>((value) => this._archiveAllowed.set(value));
    private readonly _reportActionCommand = command<string>((action) => this._toolbarReport.set(action));
    private readonly _setStarredOnlyCommand = command<boolean>((checked) => this.onExecuteSetStarredOnlyCommand(checked));
    private readonly _archiveCommand = command<void>(() => this._toolbarReport.set('Archive'), this._archiveAllowed);

    // #endregion

    // #region Properties

    /**
     * The labels of the sample hierarchy, outermost first.
     */
    public get pathLabels(): ReadonlyArray<string> {
        return PATH_LABELS;
    }

    /**
     * The selectable layout modes of the outlets and the toolbar.
     */
    public get compactModes(): ReadonlyArray<{ readonly value: PageLayoutMode; readonly label: string }> {
        return COMPACT_MODES;
    }

    /**
     * The selectable More button appearances.
     */
    public get moreAppearances(): ReadonlyArray<{ readonly value: Appearance; readonly label: string }> {
        return MORE_APPEARANCES;
    }

    /**
     * How many levels deep the current sample page is.
     */
    public get depth(): Signal<number> {
        return this._depth.asReadonly();
    }

    /**
     * Whether the Projects level cannot be navigated to.
     */
    public get projectsUnavailable(): Signal<boolean> {
        return this._projectsUnavailable.asReadonly();
    }

    /**
     * Whether the outlets show their loading placeholder.
     */
    public get showLoading(): Signal<boolean> {
        return this._showLoading.asReadonly();
    }

    /**
     * Whether the first outlet animates changed levels.
     */
    public get animate(): Signal<boolean> {
        return this._animate.asReadonly();
    }

    /**
     * Whether the nested dialog path is mounted.
     */
    public get nestedPath(): Signal<boolean> {
        return this._nestedPath.asReadonly();
    }

    /**
     * How the outlets choose between the full and the compact path.
     */
    public get compactMode(): Signal<PageLayoutMode> {
        return this._compactMode.asReadonly();
    }

    /**
     * The compact input of the outlets: `null` follows the application breakpoint.
     */
    public get compact(): Signal<boolean | null> {
        return this._compact;
    }

    /**
     * The path of the sample page.
     */
    public get levels(): Signal<ReadonlyArray<IPagePathLevel>> {
        return this._levels;
    }

    /**
     * The path a dialog declares while it is mounted.
     */
    public get nestedLevels(): ReadonlyArray<IPagePathLevel> {
        return this._nestedLevels;
    }

    /**
     * Describes the parent level activated last.
     */
    public get activation(): Signal<string> {
        return this._activation;
    }

    /**
     * How the toolbar chooses between its full and its compact layout.
     */
    public get toolbarMode(): Signal<PageLayoutMode> {
        return this._toolbarMode.asReadonly();
    }

    /**
     * The compact input of the toolbar: `null` follows the application breakpoint.
     */
    public get toolbarCompact(): Signal<boolean | null> {
        return this._toolbarCompact;
    }

    /**
     * Whether the toolbar is squeezed into a narrow container.
     */
    public get narrow(): Signal<boolean> {
        return this._narrow.asReadonly();
    }

    /**
     * Whether the More button shows its label as a tooltip only.
     */
    public get moreIconOnly(): Signal<boolean> {
        return this._moreIconOnly.asReadonly();
    }

    /**
     * The appearance of the More button.
     */
    public get moreAppearance(): Signal<Appearance> {
        return this._moreAppearance.asReadonly();
    }

    /**
     * Whether the primary action uses a short label in the compact layout.
     */
    public get shortPrimary(): Signal<boolean> {
        return this._shortPrimary.asReadonly();
    }

    /**
     * Whether the archive command can run.
     */
    public get archiveAllowed(): Signal<boolean> {
        return this._archiveAllowed.asReadonly();
    }

    /**
     * Whether the starred filter is on.
     */
    public get starredOnly(): Signal<boolean> {
        return this._starredOnly.asReadonly();
    }

    /**
     * The toolbar action activated last.
     */
    public get toolbarReport(): Signal<string> {
        return this._toolbarReport.asReadonly();
    }

    /**
     * Sets how many levels deep the current sample page is.
     */
    public get selectDepthCommand(): Command<number> {
        return this._selectDepthCommand;
    }

    /**
     * Chooses how the outlets choose between the full and the compact path.
     */
    public get selectCompactModeCommand(): Command<PageLayoutMode> {
        return this._selectCompactModeCommand;
    }

    /**
     * Sets whether the outlets show their loading placeholder.
     */
    public get setShowLoadingCommand(): Command<boolean> {
        return this._setShowLoadingCommand;
    }

    /**
     * Sets whether the first outlet animates changed levels.
     */
    public get setAnimateCommand(): Command<boolean> {
        return this._setAnimateCommand;
    }

    /**
     * Sets whether the Projects level cannot be navigated to.
     */
    public get setProjectsUnavailableCommand(): Command<boolean> {
        return this._setProjectsUnavailableCommand;
    }

    /**
     * Mounts or removes the nested dialog path.
     */
    public get setNestedPathCommand(): Command<boolean> {
        return this._setNestedPathCommand;
    }

    /**
     * Chooses how the toolbar chooses between its full and its compact layout.
     */
    public get selectToolbarModeCommand(): Command<PageLayoutMode> {
        return this._selectToolbarModeCommand;
    }

    /**
     * Chooses the appearance of the More button.
     */
    public get selectMoreAppearanceCommand(): Command<Appearance> {
        return this._selectMoreAppearanceCommand;
    }

    /**
     * Sets whether the toolbar is squeezed into a narrow container.
     */
    public get setNarrowCommand(): Command<boolean> {
        return this._setNarrowCommand;
    }

    /**
     * Sets whether the More button shows its label as a tooltip only.
     */
    public get setMoreIconOnlyCommand(): Command<boolean> {
        return this._setMoreIconOnlyCommand;
    }

    /**
     * Sets whether the primary action uses a short label in the compact layout.
     */
    public get setShortPrimaryCommand(): Command<boolean> {
        return this._setShortPrimaryCommand;
    }

    /**
     * Sets whether the archive command can run.
     */
    public get setArchiveAllowedCommand(): Command<boolean> {
        return this._setArchiveAllowedCommand;
    }

    /**
     * Reports the toolbar action that ran.
     */
    public get reportActionCommand(): Command<string> {
        return this._reportActionCommand;
    }

    /**
     * Applies the starred filter toggle.
     */
    public get setStarredOnlyCommand(): Command<boolean> {
        return this._setStarredOnlyCommand;
    }

    /**
     * Archives the project while the archive switch allows it.
     */
    public get archiveCommand(): Command<void> {
        return this._archiveCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSetStarredOnlyCommand(checked: boolean): void {
        this._starredOnly.set(checked);
        this._toolbarReport.set(checked ? 'Starred only on' : 'Starred only off');
    }

    private activateLevel(index: number, label: string): void {
        this._depth.set(index + 1);
        this._lastActivated.set(label);
    }

    // #endregion
}

/**
 * Maps a layout mode to the compact input of the outlet and the toolbar.
 */
function toCompact(mode: PageLayoutMode): boolean | null {
    return mode === 'auto' ? null : mode === 'compact';
}
