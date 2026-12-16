// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AiRailChoiceType, type AiRailBadgeVariant, type IAiRailChoiceConfigurationField } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { map, mergeMap, Subject, timer } from 'rxjs';
import type { IRailRequest } from './IRailRequest';
import { TRANSLATION_FIELDS } from './TRANSLATION_FIELDS';

// #endregion

const LATENCY_IN_MILLISECONDS = 1800;

const EXPLANATION_ITEMS: ReadonlyArray<string> = [
    'The assistant reads the notes and decisions of this project only.',
    'Nothing changes until you apply an answer yourself.',
    'Answers can be wrong; check them before you share them.',
];

const DRAWER_EXPLANATION: ReadonlyArray<string> = ['The suggestion is based on the reviews that are still open.'];

const WAITING_PROMPTS: ReadonlyArray<string> = ['Reading the project notes …', 'Collecting the open decisions …', 'Drafting the answer …'];

const SWAP_FIELDS: readonly [string, string] = ['sourceLocale', 'targetLocale'];

/**
 * The state of the AI rail page: the result switches of the first rail, the compact action switches of the second and
 * the simulated operations both rails run.
 */
@Injectable()
export class AiRailPageViewPresenter extends ViewPresenter {
    // #region Fields

    /**
     * The requests of both rails; a rail is busy while its request runs, so it never issues two at once.
     */
    private readonly _requests = new Subject<IRailRequest>();
    private readonly _choicesAvailable = signal(true);
    private readonly _noResult = signal(false);
    private readonly _outdated = signal(false);
    private readonly _fallback = signal(false);
    private readonly _partial = signal(false);
    private readonly _actionLoading = signal(false);
    private readonly _actionDisabled = signal(false);
    private readonly _floating = signal(false);
    private readonly _inlineLoading = signal(false);
    private readonly _inlineAnswer = signal<string | null>(null);
    private readonly _inlineFeedback = signal('Choose an entry in the rail to run its command.');
    private readonly _drawerLoading = signal(false);
    private readonly _drawerAnswer = signal<string | null>(null);
    private readonly _drawerFeedback = signal('Open the AI rail with the compact action, then run its choice.');
    private readonly _inlineHasResult = computed(() => this._inlineAnswer() !== null && !this._noResult());
    private readonly _statusLabel = computed(() => (this._partial() ? 'Partial' : this._fallback() ? 'Fallback' : 'Ready'));
    private readonly _statusVariant = computed<AiRailBadgeVariant>(() => (this._partial() ? 'warning' : this._fallback() ? 'info' : 'success'));
    private readonly _setChoicesAvailableCommand = command<boolean>((value) => this._choicesAvailable.set(value));
    private readonly _setNoResultCommand = command<boolean>((value) => this._noResult.set(value));
    private readonly _setOutdatedCommand = command<boolean>((value) => this._outdated.set(value));
    private readonly _setFallbackCommand = command<boolean>((value) => this._fallback.set(value));
    private readonly _setPartialCommand = command<boolean>((value) => this._partial.set(value));
    private readonly _setActionLoadingCommand = command<boolean>((value) => this._actionLoading.set(value));
    private readonly _setActionDisabledCommand = command<boolean>((value) => this._actionDisabled.set(value));
    private readonly _setFloatingCommand = command<boolean>((value) => this._floating.set(value));
    private readonly _summarizeCommand = command<void>(() => this.onExecuteSummarizeCommand());
    private readonly _askCommand = command<string>((prompt) => this.onExecuteAskCommand(prompt));
    private readonly _translateCommand = command<Readonly<Record<string, string>>>((values) => this.onExecuteTranslateCommand(values));
    private readonly _suggestNextStepsCommand = command<void>(() => this.onExecuteSuggestNextStepsCommand());

    // #endregion

    // #region Ctor

    /**
     * Answers every simulated request after a short delay.
     */
    public constructor() {
        super();
        this._requests
            .pipe(
                mergeMap((request) => timer(LATENCY_IN_MILLISECONDS).pipe(map(() => request))),
                takeUntilDestroyed(),
            )
            .subscribe((request) => this.complete(request));
    }

    // #endregion

    // #region Properties

    /**
     * The choice type constants for the template.
     */
    public get choiceTypes(): typeof AiRailChoiceType {
        return AiRailChoiceType;
    }

    /**
     * The explanation points of the first rail.
     */
    public get explanationItems(): ReadonlyArray<string> {
        return EXPLANATION_ITEMS;
    }

    /**
     * The explanation points of the second rail.
     */
    public get drawerExplanation(): ReadonlyArray<string> {
        return DRAWER_EXPLANATION;
    }

    /**
     * The typewriter messages while an operation runs.
     */
    public get waitingPrompts(): ReadonlyArray<string> {
        return WAITING_PROMPTS;
    }

    /**
     * The select fields of the translation choice.
     */
    public get translationFields(): ReadonlyArray<IAiRailChoiceConfigurationField> {
        return TRANSLATION_FIELDS;
    }

    /**
     * The two exchangeable fields of the translation choice.
     */
    public get swapFields(): readonly [string, string] {
        return SWAP_FIELDS;
    }

    /**
     * Whether the choices of the first rail can run.
     */
    public get choicesAvailable(): Signal<boolean> {
        return this._choicesAvailable.asReadonly();
    }

    /**
     * Whether the next answer of the first rail is empty.
     */
    public get noResult(): Signal<boolean> {
        return this._noResult.asReadonly();
    }

    /**
     * Whether the answer of the first rail is outdated.
     */
    public get outdated(): Signal<boolean> {
        return this._outdated.asReadonly();
    }

    /**
     * Whether the answer of the first rail came from a fallback strategy.
     */
    public get fallback(): Signal<boolean> {
        return this._fallback.asReadonly();
    }

    /**
     * Whether the answer of the first rail is partial.
     */
    public get partial(): Signal<boolean> {
        return this._partial.asReadonly();
    }

    /**
     * Whether the compact action of the second section shows its skeleton.
     */
    public get actionLoading(): Signal<boolean> {
        return this._actionLoading.asReadonly();
    }

    /**
     * Whether the compact action of the second section is disabled.
     */
    public get actionDisabled(): Signal<boolean> {
        return this._actionDisabled.asReadonly();
    }

    /**
     * Whether the rail of the second section presents its content in a sheet.
     */
    public get floating(): Signal<boolean> {
        return this._floating.asReadonly();
    }

    /**
     * Whether the operation of the first rail runs.
     */
    public get inlineLoading(): Signal<boolean> {
        return this._inlineLoading.asReadonly();
    }

    /**
     * The answer of the first rail; `null` while there is none.
     */
    public get inlineAnswer(): Signal<string | null> {
        return this._inlineAnswer.asReadonly();
    }

    /**
     * Whether the first rail has a result to show: No result withholds it, also from an answer that is already shown.
     */
    public get inlineHasResult(): Signal<boolean> {
        return this._inlineHasResult;
    }

    /**
     * Describes the operation the first rail executed last.
     */
    public get inlineFeedback(): Signal<string> {
        return this._inlineFeedback.asReadonly();
    }

    /**
     * The result status label of the first rail.
     */
    public get statusLabel(): Signal<string> {
        return this._statusLabel;
    }

    /**
     * The result status variant of the first rail.
     */
    public get statusVariant(): Signal<AiRailBadgeVariant> {
        return this._statusVariant;
    }

    /**
     * Whether the operation of the second rail runs.
     */
    public get drawerLoading(): Signal<boolean> {
        return this._drawerLoading.asReadonly();
    }

    /**
     * The answer of the second rail; `null` while there is none.
     */
    public get drawerAnswer(): Signal<string | null> {
        return this._drawerAnswer.asReadonly();
    }

    /**
     * Describes the operation the second rail executed last.
     */
    public get drawerFeedback(): Signal<string> {
        return this._drawerFeedback.asReadonly();
    }

    /**
     * Makes the choices of the first rail available or unavailable.
     */
    public get setChoicesAvailableCommand(): Command<boolean> {
        return this._setChoicesAvailableCommand;
    }

    /**
     * Withholds or shows the result of the first rail.
     */
    public get setNoResultCommand(): Command<boolean> {
        return this._setNoResultCommand;
    }

    /**
     * Marks the answer of the first rail as outdated or current.
     */
    public get setOutdatedCommand(): Command<boolean> {
        return this._setOutdatedCommand;
    }

    /**
     * Marks the answer of the first rail as a fallback answer or not.
     */
    public get setFallbackCommand(): Command<boolean> {
        return this._setFallbackCommand;
    }

    /**
     * Marks the answer of the first rail as partial or complete.
     */
    public get setPartialCommand(): Command<boolean> {
        return this._setPartialCommand;
    }

    /**
     * Shows or hides the skeleton of the compact action.
     */
    public get setActionLoadingCommand(): Command<boolean> {
        return this._setActionLoadingCommand;
    }

    /**
     * Disables or enables the compact action.
     */
    public get setActionDisabledCommand(): Command<boolean> {
        return this._setActionDisabledCommand;
    }

    /**
     * Presents the content of the second rail in a sheet or inline.
     */
    public get setFloatingCommand(): Command<boolean> {
        return this._setFloatingCommand;
    }

    /**
     * Runs the summary choice.
     */
    public get summarizeCommand(): Command<void> {
        return this._summarizeCommand;
    }

    /**
     * Runs the prompt choice with the submitted question.
     */
    public get askCommand(): Command<string> {
        return this._askCommand;
    }

    /**
     * Runs the configurable translation choice with the selected values.
     */
    public get translateCommand(): Command<Readonly<Record<string, string>>> {
        return this._translateCommand;
    }

    /**
     * Runs the only choice of the second rail.
     */
    public get suggestNextStepsCommand(): Command<void> {
        return this._suggestNextStepsCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSummarizeCommand(): void {
        this.start('Summarize ran.', 'Three decisions are open: the release date, the search rollout and the migration owner.');
    }

    private onExecuteAskCommand(prompt: string): void {
        this.start(`Ask ran with "${prompt}".`, `You asked "${prompt}". According to the notes, Grace Hopper owns this topic and answers by Thursday.`);
    }

    private onExecuteTranslateCommand(values: Readonly<Record<string, string>>): void {
        this.start(
            `Translate ran with ${JSON.stringify(values)}.`,
            `Translated the description from ${values['sourceLocale'] ?? '?'} to ${values['targetLocale'] ?? '?'} in a ${values['tone'] ?? 'neutral'} tone.`,
        );
    }

    private onExecuteSuggestNextStepsCommand(): void {
        this._drawerLoading.set(true);
        this._drawerFeedback.set('Suggest next steps ran.');
        this._requests.next({
            rail: 'drawer',
            answer: '1. Merge the search review. 2. Ask Alan Turing to sign off the migration. 3. Schedule the release notes.',
        });
    }

    /**
     * Starts a simulated operation of the first rail.
     */
    private start(feedback: string, answer: string): void {
        this._inlineLoading.set(true);
        this._inlineFeedback.set(`execute: ${feedback}`);
        this._requests.next({ rail: 'inline', answer });
    }

    /**
     * Completes a simulated operation and hands its answer to the issuing rail.
     */
    private complete(request: IRailRequest): void {
        if (request.rail === 'drawer') {
            this._drawerAnswer.set(request.answer);
            this._drawerLoading.set(false);
            return;
        }
        this._inlineAnswer.set(request.answer);
        this._inlineLoading.set(false);
    }

    // #endregion
}
