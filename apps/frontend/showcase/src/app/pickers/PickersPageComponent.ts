// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { ListComponent, ListItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/list';
import { SelectComponent, SelectItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/select';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { PickerLoadingSkeletonComponent, UserSelectDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import type { IPickerProject } from './IPickerProject';
import { PEOPLE } from './PEOPLE';
import { PICKER_PROJECTS } from './PICKER_PROJECTS';

// #endregion

/**
 * The picker building blocks, one section per use case:
 *
 * - a project picker with `ngp-picker-loading-skeleton` while it loads;
 * - `ngpUserSelect` on two selects, one with and one without an initial value, next to changes made by code.
 */
@Component({
    selector: 'app-pickers-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        ListComponent,
        ListItemComponent,
        PickerLoadingSkeletonComponent,
        SelectComponent,
        SelectItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        UserSelectDirective,
    ],
    template: `
        <app-demo-page
            heading="Pickers"
            description="Building blocks of entity pickers: the placeholder shown while results load and a select that reports only what the person chose."
        >
            <app-demo-section heading="1. Loading placeholder" description="Loading replaces the results with the placeholder.">
                <mosaik-toggle-switch appDemoControls label="Loading" [isChecked]="loading()" (checked)="loading.set(true)" (unchecked)="loading.set(false)" />
                <mosaik-card class="max-w-md" header="Move to project">
                    <div class="flex h-80 min-w-0 flex-col overflow-y-auto">
                        @if (loading()) {
                            <ngp-picker-loading-skeleton />
                        } @else {
                            <mosaik-list aria-label="Projects">
                                @for (project of projects(); track project.id) {
                                    <mosaik-list-item [value]="project.id" (click)="picked.set(project)">
                                        <div class="flex min-w-0 flex-col py-1">
                                            <mosaik-text [text]="project.name" [truncate]="true" />
                                            <mosaik-text [text]="project.owner" [readonly]="true" [truncate]="true" />
                                        </div>
                                    </mosaik-list-item>
                                } @empty {
                                    <mosaik-empty-state icon="folder" header="No projects" content="There are no projects to pick." />
                                }
                            </mosaik-list>
                        }
                    </div>
                </mosaik-card>
                <mosaik-text [text]="pickedReport()" [readonly]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Selections the person made"
                description="Mosaik reports every selection change of a select, including those caused by the bound value. ngpUserSelect reports only the selections the person made. Choose people in both selects, then change the values from code and compare the counts. The reviewer select starts without a value."
            >
                <mosaik-button appDemoControls label="Owner to Grace Hopper from code" appearance="outline" (click)="owner.set('grace')" />
                <mosaik-button appDemoControls label="Reviewer to Alan Turing from code" appearance="outline" (click)="reviewer.set('alan')" />
                <mosaik-button appDemoControls label="Reset" appearance="plain" (click)="resetSelects()" />
                <div class="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
                    <div class="flex min-w-0 flex-col gap-2">
                        <mosaik-select
                            ngpUserSelect
                            label="Owner"
                            [value]="owner()"
                            (selectionChanged)="ownerEvents.update(increment)"
                            (userSelected)="onOwnerSelected($event)"
                        >
                            @for (person of people; track person.value) {
                                <mosaik-select-item [value]="person.value" [label]="person.label" />
                            }
                        </mosaik-select>
                        <mosaik-text [text]="'selectionChanged fired ' + ownerEvents() + ' times.'" [readonly]="true" />
                        <mosaik-text [text]="report(ownerPicks(), ownerLast())" [readonly]="true" [wrap]="true" />
                    </div>
                    <div class="flex min-w-0 flex-col gap-2">
                        <mosaik-select
                            ngpUserSelect
                            label="Reviewer"
                            placeholder="Choose a reviewer"
                            [value]="reviewer()"
                            (selectionChanged)="reviewerEvents.update(increment)"
                            (userSelected)="onReviewerSelected($event)"
                        >
                            @for (person of people; track person.value) {
                                <mosaik-select-item [value]="person.value" [label]="person.label" />
                            }
                        </mosaik-select>
                        <mosaik-text [text]="'selectionChanged fired ' + reviewerEvents() + ' times.'" [readonly]="true" />
                        <mosaik-text [text]="report(reviewerPicks(), reviewerLast())" [readonly]="true" [wrap]="true" />
                    </div>
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class PickersPageComponent {
    // #region Properties

    /**
     * Whether the picker shows its loading placeholder.
     */
    protected readonly loading = signal(false);

    /**
     * The project picked last.
     */
    protected readonly picked = signal<IPickerProject | undefined>(undefined);

    /**
     * Describes the project picked last.
     */
    protected readonly pickedReport = computed(() => {
        const project = this.picked();
        return project ? `Picked "${project.name}".` : 'Click a project to pick it.';
    });

    /**
     * The results of the picker.
     */
    protected readonly projects = signal<ReadonlyArray<IPickerProject>>(PICKER_PROJECTS);

    /**
     * The people both selects offer.
     */
    protected readonly people = PEOPLE;

    /**
     * The bound value of the owner select.
     */
    protected readonly owner = signal<string | null>('ada');

    /**
     * The bound value of the reviewer select.
     */
    protected readonly reviewer = signal<string | null>(null);

    /**
     * How often the owner select fired `selectionChanged`.
     */
    protected readonly ownerEvents = signal(0);

    /**
     * How often the reviewer select fired `selectionChanged`.
     */
    protected readonly reviewerEvents = signal(0);

    /**
     * How often `userSelected` reported an owner.
     */
    protected readonly ownerPicks = signal(0);

    /**
     * How often `userSelected` reported a reviewer.
     */
    protected readonly reviewerPicks = signal(0);

    /**
     * The owner `userSelected` reported last.
     */
    protected readonly ownerLast = signal<string | undefined>(undefined);

    /**
     * The reviewer `userSelected` reported last.
     */
    protected readonly reviewerLast = signal<string | undefined>(undefined);

    /**
     * Adds one to a count.
     */
    protected readonly increment = (count: number): number => count + 1;

    // #endregion

    // #region Methods

    /**
     * Takes over the owner the person chose.
     */
    protected onOwnerSelected(value: string): void {
        this.ownerPicks.update(this.increment);
        this.ownerLast.set(value);
        this.owner.set(value);
    }

    /**
     * Takes over the reviewer the person chose.
     */
    protected onReviewerSelected(value: string): void {
        this.reviewerPicks.update(this.increment);
        this.reviewerLast.set(value);
        this.reviewer.set(value);
    }

    /**
     * Restores the initial values and forgets every count.
     */
    protected resetSelects(): void {
        this.owner.set('ada');
        this.reviewer.set(null);
        this.ownerEvents.set(0);
        this.reviewerEvents.set(0);
        this.ownerPicks.set(0);
        this.reviewerPicks.set(0);
        this.ownerLast.set(undefined);
        this.reviewerLast.set(undefined);
    }

    /**
     * Describes what `userSelected` reported for one select.
     */
    protected report(picks: number, last: string | undefined): string {
        const name = PEOPLE.find((person) => person.value === last)?.label ?? last;
        return picks === 0
            ? 'userSelected has not reported a selection yet.'
            : `userSelected reported ${picks} ${picks === 1 ? 'selection' : 'selections'}, last "${name}".`;
    }

    // #endregion
}
