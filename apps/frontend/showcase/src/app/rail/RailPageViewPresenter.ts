// #region Imports

import { inject, Injectable, signal, type Signal } from '@angular/core';
import type { Appearance, Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IRailContentRequest } from './IRailContentRequest';
import { RailDrawerOpener } from './RailDrawerOpener';

// #endregion

const OPEN_WIDTH = 320;
const ACTIONS_WIDTH = 56;

const APPEARANCES: ReadonlyArray<{ readonly value: Appearance; readonly label: string }> = [
    { value: 'solid', label: 'Solid' },
    { value: 'soft', label: 'Soft' },
    { value: 'outline', label: 'Outline' },
    { value: 'plain', label: 'Plain' },
];

const VARIANTS: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
    { value: 'neutral', label: 'Neutral' },
    { value: 'primary', label: 'Primary' },
];

/**
 * The state of the rail page: the options of the docked rail, the content the page requests and the drawers it opened.
 */
@Injectable()
export class RailPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _drawerOpener = inject(RailDrawerOpener);
    private readonly _floating = signal(false);
    private readonly _notesVisible = signal(true);
    private readonly _commentsLoading = signal(false);
    private readonly _historyDisabled = signal(false);
    private readonly _historyRegistered = signal(true);
    private readonly _appearance = signal<Appearance>('solid');
    private readonly _variant = signal<Variant>('neutral');
    private readonly _contentRequest = signal<IRailContentRequest | null>(null);
    private readonly _railReport = signal('The page has not handled an action yet.');
    private readonly _drawerReport = signal('No drawer has been opened yet.');
    private _openedDrawers = 0;
    private readonly _setFloatingCommand = command<boolean>((value) => this._floating.set(value));
    private readonly _setNotesVisibleCommand = command<boolean>((value) => this._notesVisible.set(value));
    private readonly _setCommentsLoadingCommand = command<boolean>((value) => this._commentsLoading.set(value));
    private readonly _setHistoryDisabledCommand = command<boolean>((value) => this._historyDisabled.set(value));
    private readonly _setHistoryRegisteredCommand = command<boolean>((value) => this._historyRegistered.set(value));
    private readonly _selectAppearanceCommand = command<Appearance>((value) => this._appearance.set(value));
    private readonly _selectVariantCommand = command<Variant>((value) => this._variant.set(value));
    private readonly _openCommentsCommand = command<void>(() => this._contentRequest.set({ target: 'comments' }));
    private readonly _shareCommand = command<void>(() => this._railReport.set('Share has no target: the page handled its click.'));
    private readonly _openDrawerCommand = command<void>(() => this.onExecuteOpenDrawerCommand());

    // #endregion

    // #region Properties

    /**
     * The width of the rail column while a panel is docked open.
     */
    public get openWidth(): number {
        return OPEN_WIDTH;
    }

    /**
     * The width of the rail column while it shows its actions.
     */
    public get actionsWidth(): number {
        return ACTIONS_WIDTH;
    }

    /**
     * The selectable action appearances.
     */
    public get appearances(): ReadonlyArray<{ readonly value: Appearance; readonly label: string }> {
        return APPEARANCES;
    }

    /**
     * The selectable action colors.
     */
    public get variants(): ReadonlyArray<{ readonly value: Variant; readonly label: string }> {
        return VARIANTS;
    }

    /**
     * Whether the rail presents its content in a sheet.
     */
    public get floating(): Signal<boolean> {
        return this._floating.asReadonly();
    }

    /**
     * Whether the notes action takes part in the rail.
     */
    public get notesVisible(): Signal<boolean> {
        return this._notesVisible.asReadonly();
    }

    /**
     * Whether the comments action shows its loading placeholder.
     */
    public get commentsLoading(): Signal<boolean> {
        return this._commentsLoading.asReadonly();
    }

    /**
     * Whether the history action is unavailable.
     */
    public get historyDisabled(): Signal<boolean> {
        return this._historyDisabled.asReadonly();
    }

    /**
     * Whether the history content is declared.
     */
    public get historyRegistered(): Signal<boolean> {
        return this._historyRegistered.asReadonly();
    }

    /**
     * The appearance of every action.
     */
    public get appearance(): Signal<Appearance> {
        return this._appearance.asReadonly();
    }

    /**
     * The color of every action.
     */
    public get variant(): Signal<Variant> {
        return this._variant.asReadonly();
    }

    /**
     * The content the page last asked the rail to show.
     */
    public get contentRequest(): Signal<IRailContentRequest | null> {
        return this._contentRequest.asReadonly();
    }

    /**
     * The last action the page handled itself.
     */
    public get railReport(): Signal<string> {
        return this._railReport.asReadonly();
    }

    /**
     * Describes the drawers the second section opened.
     */
    public get drawerReport(): Signal<string> {
        return this._drawerReport.asReadonly();
    }

    /**
     * Presents the rail content in a sheet or docked.
     */
    public get setFloatingCommand(): Command<boolean> {
        return this._setFloatingCommand;
    }

    /**
     * Shows or hides the notes action.
     */
    public get setNotesVisibleCommand(): Command<boolean> {
        return this._setNotesVisibleCommand;
    }

    /**
     * Shows or hides the loading placeholder of the comments action.
     */
    public get setCommentsLoadingCommand(): Command<boolean> {
        return this._setCommentsLoadingCommand;
    }

    /**
     * Makes the history action unavailable or available.
     */
    public get setHistoryDisabledCommand(): Command<boolean> {
        return this._setHistoryDisabledCommand;
    }

    /**
     * Declares or removes the history content.
     */
    public get setHistoryRegisteredCommand(): Command<boolean> {
        return this._setHistoryRegisteredCommand;
    }

    /**
     * Chooses the appearance of every action.
     */
    public get selectAppearanceCommand(): Command<Appearance> {
        return this._selectAppearanceCommand;
    }

    /**
     * Chooses the color of every action.
     */
    public get selectVariantCommand(): Command<Variant> {
        return this._selectVariantCommand;
    }

    /**
     * Asks the rail to show the comments, as if their action had been clicked.
     */
    public get openCommentsCommand(): Command<void> {
        return this._openCommentsCommand;
    }

    /**
     * Handles the share action, which has no target.
     */
    public get shareCommand(): Command<void> {
        return this._shareCommand;
    }

    /**
     * Opens the ticket drawer with its rail.
     */
    public get openDrawerCommand(): Command<void> {
        return this._openDrawerCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteOpenDrawerCommand(): void {
        const id = this._drawerOpener.open();
        this._openedDrawers++;
        this._drawerReport.set(`Opened drawer ${id}; ${this._openedDrawers} opened so far.`);
    }

    // #endregion
}
