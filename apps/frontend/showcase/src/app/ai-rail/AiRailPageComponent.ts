// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    AiRailActionComponent,
    AiRailChoiceComponent,
    AiRailChoiceType,
    AiRailComponent,
    RailActionsComponent,
    RailComponent,
    RailContentDirective,
    type AiRailBadgeVariant,
} from '@pixel-brewery/ngpel-ui';
import { map, mergeMap, Subject, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { TRANSLATION_FIELDS } from './TRANSLATION_FIELDS';

// #endregion

const LATENCY_IN_MILLISECONDS = 1800;

/**
 * One simulated AI request of the page.
 */
interface IRailRequest {
    // #region Properties

    /** The rail that issued the request. */
    readonly rail: 'inline' | 'drawer';

    /** The text the simulated answer is built from. */
    readonly answer: string;

    // #endregion
}

/**
 * `ngp-ai-rail` with its declarative `ngp-ai-rail-choice` entries and `ngp-ai-rail-action`, one section per use case:
 *
 * - the three choice types (action, prompt, configuration) and every result state: complete, outdated, fallback,
 *   partial and empty, while a simulated operation answers;
 * - the compact action that opens the AI rail inside a `ngp-rail`, while loading, disabled and in the floating sheet.
 */
@Component({
    selector: 'app-ai-rail-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AiRailActionComponent,
        AiRailChoiceComponent,
        AiRailComponent,
        CardComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="AI rail"
            description="An inline AI interaction for a drawer rail. The host declares the choices and owns the operations; the rail walks through the choice list, the prompt or configuration step, the busy state and the result."
        >
            <app-demo-section
                heading="1. Choices and results"
                description="Summarize runs at once, Ask opens a prompt (at least three characters), Translate opens select fields whose two languages can be exchanged. The simulated operation answers after 1.8 seconds. Outdated, Fallback and Partial change the shown result live; with No result a completed operation returns to its step, and switching it on while a result is shown displays the empty message. The prompt's microphone needs a real microphone and asks for permission only when pressed."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Choices available"
                    [isChecked]="choicesAvailable()"
                    (checked)="choicesAvailable.set(true)"
                    (unchecked)="choicesAvailable.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="No result"
                    [isChecked]="noResult()"
                    (checked)="noResult.set(true)"
                    (unchecked)="noResult.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Outdated"
                    [isChecked]="outdated()"
                    (checked)="outdated.set(true)"
                    (unchecked)="outdated.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Fallback"
                    [isChecked]="fallback()"
                    (checked)="fallback.set(true)"
                    (unchecked)="fallback.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="Partial" [isChecked]="partial()" (checked)="partial.set(true)" (unchecked)="partial.set(false)" />
                <mosaik-card class="w-full max-w-md">
                    <div class="p-4">
                        <ngp-ai-rail
                            header="Use AI on this project"
                            description="Choose what the assistant should do with the Spring release."
                            explanationTitle="How the assistant works"
                            [explanationItems]="explanationItems"
                            loadingLabel="The assistant is working"
                            [waitingPrompts]="waitingPrompts"
                            [loading]="inlineLoading()"
                            [hasResult]="inlineHasResult()"
                            [statusLabel]="statusLabel()"
                            [statusVariant]="statusVariant()"
                            sourceLabel="Project notes"
                            [isOutdated]="outdated()"
                            outdatedText="The project changed after this answer was generated."
                            [isFallback]="fallback()"
                            fallbackText="The primary model was unavailable; a smaller model answered."
                            [isPartial]="partial()"
                            partialText="Only the first half of the notes could be read."
                            emptyText="The assistant found nothing to report for this project."
                        >
                            <ngp-ai-rail-choice
                                key="summary"
                                [type]="choiceTypes.ACTION"
                                label="Summarize"
                                description="Condense the open decisions of the release."
                                icon="list-bullet"
                                [disabled]="!choicesAvailable()"
                                (execute)="summarize()"
                            />
                            <ngp-ai-rail-choice
                                key="question"
                                [type]="choiceTypes.PROMPT"
                                label="Ask about the project"
                                description="Ask a free question; the answer cites the notes."
                                icon="chat-help"
                                promptPlaceholder="For example: who owns the search changes?"
                                [minimumPromptLength]="3"
                                [maximumPromptLength]="500"
                                [disabled]="!choicesAvailable()"
                                (execute)="ask($event)"
                            />
                            <ngp-ai-rail-choice
                                key="translation"
                                [type]="choiceTypes.CONFIGURATION"
                                label="Translate the description"
                                description="Pick the languages and the tone."
                                icon="text"
                                [configurationFields]="translationFields"
                                configurationSubmitLabel="Translate"
                                [configurationSwapFields]="swapFields"
                                [configurationRequireDistinctSwapValues]="true"
                                configurationSwapLabel="Exchange languages"
                                [disabled]="!choicesAvailable()"
                                (configurationExecute)="translate($event)"
                            />
                            <mosaik-chip ngpAiRailSummary label="3 sources" size="small" appearance="soft" />
                            <div ngpAiRailResult class="flex min-w-0 flex-col gap-2">
                                <mosaik-text [text]="inlineAnswer() ?? ''" [wrap]="true" />
                            </div>
                        </ngp-ai-rail>
                    </div>
                </mosaik-card>
                <mosaik-text [text]="inlineFeedback()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Rail action"
                description="The compact action opens the AI rail content of the surrounding ngp-rail. It shows a skeleton while its feature loads and can be disabled; in the floating sheet presentation it shows its short label and opens the content in a sheet."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Loading"
                    [isChecked]="actionLoading()"
                    (checked)="actionLoading.set(true)"
                    (unchecked)="actionLoading.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="actionDisabled()"
                    (checked)="actionDisabled.set(true)"
                    (unchecked)="actionDisabled.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Floating sheet"
                    [isChecked]="floating()"
                    (checked)="floating.set(true)"
                    (unchecked)="floating.set(false)"
                />
                <mosaik-card class="w-full max-w-md">
                    <div class="h-[520px] min-h-0 p-4">
                        <ngp-rail [floating]="floating()" backLabel="Back to the actions" closeLabel="Close">
                            <ngp-rail-actions>
                                <ngp-ai-rail-action label="Use AI" floatingLabel="AI" [loading]="actionLoading()" [disabled]="actionDisabled()" />
                            </ngp-rail-actions>
                            <div ngpRailContent="ai">
                                <ngp-ai-rail
                                    header="Next steps"
                                    description="Let the assistant propose what to do next."
                                    explanationTitle="What happens"
                                    [explanationItems]="drawerExplanation"
                                    [waitingPrompts]="waitingPrompts"
                                    [loading]="drawerLoading()"
                                    [hasResult]="drawerAnswer() !== null"
                                    statusLabel="Ready"
                                    statusVariant="success"
                                >
                                    <ngp-ai-rail-choice
                                        key="next-steps"
                                        [type]="choiceTypes.ACTION"
                                        label="Suggest next steps"
                                        description="Three steps based on the open reviews."
                                        icon="list-task"
                                        (execute)="suggestNextSteps()"
                                    />
                                    <div ngpAiRailResult class="flex min-w-0 flex-col gap-2">
                                        <mosaik-text [text]="drawerAnswer() ?? ''" [wrap]="true" />
                                    </div>
                                </ngp-ai-rail>
                            </div>
                        </ngp-rail>
                    </div>
                </mosaik-card>
                <mosaik-text [text]="drawerFeedback()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class AiRailPageComponent {
    // #region Fields

    /**
     * The requests of both rails; a rail is busy while its request runs, so it never issues two at once.
     */
    private readonly _requests = new Subject<IRailRequest>();

    // #endregion

    // #region Ctor

    /**
     * Answers every simulated request after a short delay.
     */
    public constructor() {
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
    protected readonly choiceTypes = AiRailChoiceType;

    /**
     * The explanation points of the first rail.
     */
    protected readonly explanationItems: ReadonlyArray<string> = [
        'The assistant reads the notes and decisions of this project only.',
        'Nothing changes until you apply an answer yourself.',
        'Answers can be wrong; check them before you share them.',
    ];

    /**
     * The explanation points of the second rail.
     */
    protected readonly drawerExplanation: ReadonlyArray<string> = ['The suggestion is based on the reviews that are still open.'];

    /**
     * The typewriter messages while an operation runs.
     */
    protected readonly waitingPrompts: ReadonlyArray<string> = ['Reading the project notes …', 'Collecting the open decisions …', 'Drafting the answer …'];

    /**
     * The select fields of the translation choice.
     */
    protected readonly translationFields = TRANSLATION_FIELDS;

    /**
     * The two exchangeable fields of the translation choice.
     */
    protected readonly swapFields: readonly [string, string] = ['sourceLocale', 'targetLocale'];

    /**
     * Whether the choices of the first rail can run.
     */
    protected readonly choicesAvailable = signal(true);

    /**
     * Whether the next answer of the first rail is empty.
     */
    protected readonly noResult = signal(false);

    /**
     * Whether the answer of the first rail is outdated.
     */
    protected readonly outdated = signal(false);

    /**
     * Whether the answer of the first rail came from a fallback strategy.
     */
    protected readonly fallback = signal(false);

    /**
     * Whether the answer of the first rail is partial.
     */
    protected readonly partial = signal(false);

    /**
     * Whether the operation of the first rail runs.
     */
    protected readonly inlineLoading = signal(false);

    /**
     * The answer of the first rail; `null` while there is none.
     */
    protected readonly inlineAnswer = signal<string | null>(null);

    /**
     * Whether the first rail has a result to show: No result withholds it, also from an answer that is already shown.
     */
    protected readonly inlineHasResult = computed(() => this.inlineAnswer() !== null && !this.noResult());

    /**
     * Describes the operation the first rail executed last.
     */
    protected readonly inlineFeedback = signal('Choose an entry in the rail to run its command.');

    /**
     * The result status label of the first rail.
     */
    protected readonly statusLabel = computed(() => (this.partial() ? 'Partial' : this.fallback() ? 'Fallback' : 'Ready'));

    /**
     * The result status variant of the first rail.
     */
    protected readonly statusVariant = computed<AiRailBadgeVariant>(() => (this.partial() ? 'warning' : this.fallback() ? 'info' : 'success'));

    /**
     * Whether the compact action of the second section shows its skeleton.
     */
    protected readonly actionLoading = signal(false);

    /**
     * Whether the compact action of the second section is disabled.
     */
    protected readonly actionDisabled = signal(false);

    /**
     * Whether the rail of the second section presents its content in a sheet.
     */
    protected readonly floating = signal(false);

    /**
     * Whether the operation of the second rail runs.
     */
    protected readonly drawerLoading = signal(false);

    /**
     * The answer of the second rail; `null` while there is none.
     */
    protected readonly drawerAnswer = signal<string | null>(null);

    /**
     * Describes the operation the second rail executed last.
     */
    protected readonly drawerFeedback = signal('Open the AI rail with the compact action, then run its choice.');

    // #endregion

    // #region Methods

    /**
     * Runs the summary choice.
     */
    protected summarize(): void {
        this.start('Summarize ran.', 'Three decisions are open: the release date, the search rollout and the migration owner.');
    }

    /**
     * Runs the prompt choice with the submitted question.
     */
    protected ask(prompt: string): void {
        this.start(`Ask ran with "${prompt}".`, `You asked "${prompt}". According to the notes, Grace Hopper owns this topic and answers by Thursday.`);
    }

    /**
     * Runs the configurable translation choice with the selected values.
     */
    protected translate(values: Readonly<Record<string, string>>): void {
        this.start(
            `Translate ran with ${JSON.stringify(values)}.`,
            `Translated the description from ${values['sourceLocale'] ?? '?'} to ${values['targetLocale'] ?? '?'} in a ${values['tone'] ?? 'neutral'} tone.`,
        );
    }

    /**
     * Runs the only choice of the second rail.
     */
    protected suggestNextSteps(): void {
        this.drawerLoading.set(true);
        this.drawerFeedback.set('Suggest next steps ran.');
        this._requests.next({
            rail: 'drawer',
            answer: '1. Merge the search review. 2. Ask Alan Turing to sign off the migration. 3. Schedule the release notes.',
        });
    }

    /**
     * Starts a simulated operation of the first rail.
     */
    private start(feedback: string, answer: string): void {
        this.inlineLoading.set(true);
        this.inlineFeedback.set(`execute: ${feedback}`);
        this._requests.next({ rail: 'inline', answer });
    }

    /**
     * Completes a simulated operation and hands its answer to the issuing rail.
     */
    private complete(request: IRailRequest): void {
        if (request.rail === 'drawer') {
            this.drawerAnswer.set(request.answer);
            this.drawerLoading.set(false);
            return;
        }
        this.inlineAnswer.set(request.answer);
        this.inlineLoading.set(false);
    }

    // #endregion
}
