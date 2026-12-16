// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';

// #endregion

const RANGES: ReadonlyArray<{ readonly value: string; readonly label: string; readonly longLabel: string }> = [
    { value: 'day', label: 'Day', longLabel: 'Single day' },
    { value: 'week', label: 'Week', longLabel: 'Working week' },
    { value: 'month', label: 'Month', longLabel: 'Calendar month' },
    { value: 'year', label: 'Year', longLabel: 'Whole year' },
];

const SECTIONS: ReadonlyArray<{ readonly label: string; readonly icon: string }> = [
    { label: 'Overview', icon: 'home' },
    { label: 'Tasks', icon: 'list-task' },
    { label: 'Files', icon: 'folder' },
    { label: 'Activity', icon: 'clock' },
    { label: 'Settings', icon: 'settings' },
];

const MONTHS: ReadonlyArray<string> = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * The state of the gliding indicator page: the active item of each of the three groups and their layout options.
 */
@Injectable()
export class GlidingIndicatorPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _range = signal<string | null>('week');
    private readonly _longLabels = signal(false);
    private readonly _sectionIndex = signal(0);
    private readonly _roomy = signal(false);
    private readonly _month = signal('Mar');
    private readonly _sixColumns = signal(false);
    private readonly _rangeReport = computed(() => {
        const range = this._range();
        return range === null ? 'Nothing is active: the directive removed data-ngp-indicator and the indicator is hidden.' : `Active range: ${range}.`;
    });
    private readonly _activeSection = computed(() => SECTIONS[this._sectionIndex()]?.label ?? '');
    private readonly _canClearRange = computed(() => this._range() !== null);
    private readonly _canMoveToPreviousSection = computed(() => this._sectionIndex() !== 0);
    private readonly _canMoveToNextSection = computed(() => this._sectionIndex() !== SECTIONS.length - 1);
    private readonly _selectRangeCommand = command<string>((range) => this._range.set(range));
    private readonly _clearRangeCommand = command<void>(() => this._range.set(null), this._canClearRange);
    private readonly _setLongLabelsCommand = command<boolean>((longLabels) => this._longLabels.set(longLabels));
    private readonly _selectSectionCommand = command<number>((index) => this._sectionIndex.set(index));
    private readonly _previousSectionCommand = command<void>(() => this.moveSection(-1), this._canMoveToPreviousSection);
    private readonly _nextSectionCommand = command<void>(() => this.moveSection(1), this._canMoveToNextSection);
    private readonly _setRoomyCommand = command<boolean>((roomy) => this._roomy.set(roomy));
    private readonly _selectMonthCommand = command<string>((month) => this._month.set(month));
    private readonly _setSixColumnsCommand = command<boolean>((sixColumns) => this._sixColumns.set(sixColumns));

    // #endregion

    // #region Properties

    /**
     * The ranges of the first group.
     */
    public get ranges(): ReadonlyArray<{ readonly value: string; readonly label: string; readonly longLabel: string }> {
        return RANGES;
    }

    /**
     * The chosen range of the first group, `null` when nothing is chosen.
     */
    public get range(): Signal<string | null> {
        return this._range.asReadonly();
    }

    /**
     * Whether the buttons of the first group show their long labels.
     */
    public get longLabels(): Signal<boolean> {
        return this._longLabels.asReadonly();
    }

    /**
     * Describes the identity bound to the first group.
     */
    public get rangeReport(): Signal<string> {
        return this._rangeReport;
    }

    /**
     * The sections of the second group.
     */
    public get sections(): ReadonlyArray<{ readonly label: string; readonly icon: string }> {
        return SECTIONS;
    }

    /**
     * The index of the active section of the second group.
     */
    public get sectionIndex(): Signal<number> {
        return this._sectionIndex.asReadonly();
    }

    /**
     * The label of the active section of the second group.
     */
    public get activeSection(): Signal<string> {
        return this._activeSection;
    }

    /**
     * Whether the second group spaces its items further apart.
     */
    public get roomy(): Signal<boolean> {
        return this._roomy.asReadonly();
    }

    /**
     * The months of the third group.
     */
    public get months(): ReadonlyArray<string> {
        return MONTHS;
    }

    /**
     * The active month of the third group.
     */
    public get month(): Signal<string> {
        return this._month.asReadonly();
    }

    /**
     * Whether the third group lays the months out in six columns.
     */
    public get sixColumns(): Signal<boolean> {
        return this._sixColumns.asReadonly();
    }

    /**
     * Whether a range is chosen that can be cleared.
     */
    public get canClearRange(): Signal<boolean> {
        return this._canClearRange;
    }

    /**
     * Whether a section precedes the active one.
     */
    public get canMoveToPreviousSection(): Signal<boolean> {
        return this._canMoveToPreviousSection;
    }

    /**
     * Whether a section follows the active one.
     */
    public get canMoveToNextSection(): Signal<boolean> {
        return this._canMoveToNextSection;
    }

    /**
     * Chooses a range of the first group.
     */
    public get selectRangeCommand(): Command<string> {
        return this._selectRangeCommand;
    }

    /**
     * Clears the range of the first group.
     */
    public get clearRangeCommand(): Command<void> {
        return this._clearRangeCommand;
    }

    /**
     * Switches the long labels of the first group.
     */
    public get setLongLabelsCommand(): Command<boolean> {
        return this._setLongLabelsCommand;
    }

    /**
     * Activates a section of the second group by its index.
     */
    public get selectSectionCommand(): Command<number> {
        return this._selectSectionCommand;
    }

    /**
     * Activates the previous section of the second group.
     */
    public get previousSectionCommand(): Command<void> {
        return this._previousSectionCommand;
    }

    /**
     * Activates the next section of the second group.
     */
    public get nextSectionCommand(): Command<void> {
        return this._nextSectionCommand;
    }

    /**
     * Switches the roomy spacing of the second group.
     */
    public get setRoomyCommand(): Command<boolean> {
        return this._setRoomyCommand;
    }

    /**
     * Activates a month of the third group.
     */
    public get selectMonthCommand(): Command<string> {
        return this._selectMonthCommand;
    }

    /**
     * Switches the six-column layout of the third group.
     */
    public get setSixColumnsCommand(): Command<boolean> {
        return this._setSixColumnsCommand;
    }

    // #endregion

    // #region Methods

    private moveSection(step: number): void {
        this._sectionIndex.update((index) => Math.min(SECTIONS.length - 1, Math.max(0, index + step)));
    }

    // #endregion
}
