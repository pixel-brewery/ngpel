// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IPickerProject } from './IPickerProject';
import { PEOPLE } from './PEOPLE';
import { PICKER_PROJECTS } from './PICKER_PROJECTS';

// #endregion

const INITIAL_OWNER = 'ada';

/**
 * The state of the pickers page: the project picker and the owner and reviewer selects with what they reported.
 */
@Injectable()
export class PickersPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _projectsLoading = signal(false);
    private readonly _picked = signal<IPickerProject | undefined>(undefined);
    private readonly _projects = signal<ReadonlyArray<IPickerProject>>(PICKER_PROJECTS);
    private readonly _owner = signal<string | null>(INITIAL_OWNER);
    private readonly _reviewer = signal<string | null>(null);
    private readonly _ownerEvents = signal(0);
    private readonly _reviewerEvents = signal(0);
    private readonly _ownerPicks = signal(0);
    private readonly _reviewerPicks = signal(0);
    private readonly _ownerLast = signal<string | undefined>(undefined);
    private readonly _reviewerLast = signal<string | undefined>(undefined);
    private readonly _pickedReport = computed(() => {
        const project = this._picked();
        return project ? `Picked "${project.name}".` : 'Click a project to pick it.';
    });
    private readonly _setProjectsLoadingCommand = command<boolean>((value) => this._projectsLoading.set(value));
    private readonly _pickProjectCommand = command<IPickerProject>((project) => this._picked.set(project));
    private readonly _setOwnerFromCodeCommand = command<void>(() => this._owner.set('grace'));
    private readonly _setReviewerFromCodeCommand = command<void>(() => this._reviewer.set('alan'));
    private readonly _resetCommand = command<void>(() => this.onExecuteResetCommand());
    private readonly _countOwnerEventCommand = command<void>(() => this._ownerEvents.update((count) => count + 1));
    private readonly _countReviewerEventCommand = command<void>(() => this._reviewerEvents.update((count) => count + 1));
    private readonly _selectOwnerCommand = command<string>((value) => this.onExecuteSelectOwnerCommand(value));
    private readonly _selectReviewerCommand = command<string>((value) => this.onExecuteSelectReviewerCommand(value));

    // #endregion

    // #region Properties

    /**
     * The people both selects offer.
     */
    public get people(): ReadonlyArray<{ readonly value: string; readonly label: string }> {
        return PEOPLE;
    }

    /**
     * Whether the picker shows its loading placeholder.
     */
    public get projectsLoading(): Signal<boolean> {
        return this._projectsLoading.asReadonly();
    }

    /**
     * The results of the picker.
     */
    public get projects(): Signal<ReadonlyArray<IPickerProject>> {
        return this._projects.asReadonly();
    }

    /**
     * Describes the project picked last.
     */
    public get pickedReport(): Signal<string> {
        return this._pickedReport;
    }

    /**
     * The bound value of the owner select.
     */
    public get owner(): Signal<string | null> {
        return this._owner.asReadonly();
    }

    /**
     * The bound value of the reviewer select.
     */
    public get reviewer(): Signal<string | null> {
        return this._reviewer.asReadonly();
    }

    /**
     * How often the owner select fired `selectionChanged`.
     */
    public get ownerEvents(): Signal<number> {
        return this._ownerEvents.asReadonly();
    }

    /**
     * How often the reviewer select fired `selectionChanged`.
     */
    public get reviewerEvents(): Signal<number> {
        return this._reviewerEvents.asReadonly();
    }

    /**
     * How often `userSelected` reported an owner.
     */
    public get ownerPicks(): Signal<number> {
        return this._ownerPicks.asReadonly();
    }

    /**
     * How often `userSelected` reported a reviewer.
     */
    public get reviewerPicks(): Signal<number> {
        return this._reviewerPicks.asReadonly();
    }

    /**
     * The owner `userSelected` reported last.
     */
    public get ownerLast(): Signal<string | undefined> {
        return this._ownerLast.asReadonly();
    }

    /**
     * The reviewer `userSelected` reported last.
     */
    public get reviewerLast(): Signal<string | undefined> {
        return this._reviewerLast.asReadonly();
    }

    /**
     * Shows or hides the loading placeholder of the picker.
     */
    public get setProjectsLoadingCommand(): Command<boolean> {
        return this._setProjectsLoadingCommand;
    }

    /**
     * Picks a project.
     */
    public get pickProjectCommand(): Command<IPickerProject> {
        return this._pickProjectCommand;
    }

    /**
     * Sets the owner to Grace Hopper from code.
     */
    public get setOwnerFromCodeCommand(): Command<void> {
        return this._setOwnerFromCodeCommand;
    }

    /**
     * Sets the reviewer to Alan Turing from code.
     */
    public get setReviewerFromCodeCommand(): Command<void> {
        return this._setReviewerFromCodeCommand;
    }

    /**
     * Restores the initial values and forgets every count.
     */
    public get resetCommand(): Command<void> {
        return this._resetCommand;
    }

    /**
     * Counts a `selectionChanged` of the owner select.
     */
    public get countOwnerEventCommand(): Command<void> {
        return this._countOwnerEventCommand;
    }

    /**
     * Counts a `selectionChanged` of the reviewer select.
     */
    public get countReviewerEventCommand(): Command<void> {
        return this._countReviewerEventCommand;
    }

    /**
     * Takes over the owner the person chose.
     */
    public get selectOwnerCommand(): Command<string> {
        return this._selectOwnerCommand;
    }

    /**
     * Takes over the reviewer the person chose.
     */
    public get selectReviewerCommand(): Command<string> {
        return this._selectReviewerCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSelectOwnerCommand(value: string): void {
        this._ownerPicks.update((count) => count + 1);
        this._ownerLast.set(value);
        this._owner.set(value);
    }

    private onExecuteSelectReviewerCommand(value: string): void {
        this._reviewerPicks.update((count) => count + 1);
        this._reviewerLast.set(value);
        this._reviewer.set(value);
    }

    private onExecuteResetCommand(): void {
        this._owner.set(INITIAL_OWNER);
        this._reviewer.set(null);
        this._ownerEvents.set(0);
        this._reviewerEvents.set(0);
        this._ownerPicks.set(0);
        this._reviewerPicks.set(0);
        this._ownerLast.set(undefined);
        this._reviewerLast.set(undefined);
    }

    // #endregion
}
