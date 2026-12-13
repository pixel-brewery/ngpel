// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { BoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/box';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { GlidingIndicatorDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

/**
 * `ngpGlidingIndicator` on three item groups, each sharing one indicator that glides to the active item:
 *
 * - segment-like buttons in a row, with labels that change their width and a cleared selection;
 * - a vertical navigation list moved by the Previous and Next controls, in two spacings;
 * - a wrapping grid of months, where the indicator moves on both axes and follows a changed column count.
 */
@Component({
    selector: 'app-gliding-indicator-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [BoxComponent, ButtonComponent, DemoPageComponent, DemoSectionComponent, GlidingIndicatorDirective, TextComponent, ToggleSwitchComponent],
    styles: `
        .indicator-host {
            position: relative;
            isolation: isolate;
        }

        /* The directive only measures; the page places one Mosaik box on the published box of the active item. */
        .indicator {
            --box-width: var(--ngp-indicator-width, 0px);
            --box-height: var(--ngp-indicator-height, 0px);

            position: absolute;
            top: 0;
            left: 0;
            z-index: -1;
            translate: var(--ngp-indicator-x, 0px) var(--ngp-indicator-y, 0px);
            opacity: 0;
            pointer-events: none;
            transition-duration: var(--mosaik-duration-medium, 250ms);
            transition-property: translate, width, min-width, height, min-height, opacity;
            transition-timing-function: var(--mosaik-motion-spring-snap, ease);
        }

        [data-ngp-indicator] > .indicator {
            opacity: 1;
        }

        [data-ngp-indicator-instant] > .indicator {
            transition-property: none;
        }

        @media (prefers-reduced-motion: reduce) {
            .indicator {
                transition-property: none;
            }
        }
    `,
    template: `
        <app-demo-page
            heading="Gliding indicator"
            description="One shared indicator per group glides from the previous to the next active item. The directive measures the active item and publishes its box; the indicator itself is a Mosaik box the page positions with that box."
        >
            <app-demo-section
                heading="1. Segment-like buttons"
                description="Choose a range. Long labels change the width of every button and the indicator follows the new size. Clear selection hides the indicator; the next choice places it without gliding in from nowhere."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Long labels"
                    [isChecked]="longLabels()"
                    (checked)="longLabels.set(true)"
                    (unchecked)="longLabels.set(false)"
                />
                <mosaik-button
                    appDemoControls
                    label="Clear selection"
                    icon="close"
                    appearance="plain"
                    [disabled]="range() === null"
                    (click)="range.set(null)"
                />
                <div
                    class="indicator-host flex w-fit max-w-full min-w-0 flex-wrap gap-1 p-1"
                    role="group"
                    aria-label="Range"
                    [ngpGlidingIndicator]="range()"
                    ngpGlidingIndicatorTarget="[data-active]"
                >
                    <mosaik-box class="indicator" aria-hidden="true" [highlighted]="true" [cornered]="true" />
                    @for (option of ranges; track option.value) {
                        <mosaik-button
                            appearance="plain"
                            [label]="longLabels() ? option.longLabel : option.label"
                            [attr.data-active]="range() === option.value ? '' : null"
                            [attr.aria-pressed]="range() === option.value"
                            (click)="range.set(option.value)"
                        />
                    }
                </div>
                <mosaik-text [text]="rangeReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Vertical list"
                description="Move through the sections of a project with Previous and Next or click a section. The target selector of this group is [aria-current]. Roomy spacing changes the distance between the items."
            >
                <mosaik-button appDemoControls label="Previous" icon="chevron-up" [disabled]="sectionIndex() === 0" (click)="moveSection(-1)" />
                <mosaik-button appDemoControls label="Next" icon="chevron-down" [disabled]="sectionIndex() === sections.length - 1" (click)="moveSection(1)" />
                <mosaik-toggle-switch appDemoControls label="Roomy spacing" [isChecked]="roomy()" (checked)="roomy.set(true)" (unchecked)="roomy.set(false)" />
                <nav
                    class="indicator-host flex w-64 max-w-full min-w-0 flex-col p-1"
                    aria-label="Project sections"
                    [class.gap-1]="!roomy()"
                    [class.gap-4]="roomy()"
                    [ngpGlidingIndicator]="sectionIndex()"
                    ngpGlidingIndicatorTarget="[aria-current]"
                >
                    <mosaik-box class="indicator" aria-hidden="true" [highlighted]="true" [cornered]="true" />
                    @for (section of sections; track section.label; let index = $index) {
                        <mosaik-button
                            appearance="plain"
                            horizontalContentAlignment="left"
                            fit="width"
                            [label]="section.label"
                            [icon]="section.icon"
                            [attr.aria-current]="sectionIndex() === index ? 'page' : null"
                            (click)="sectionIndex.set(index)"
                        />
                    }
                </nav>
                <mosaik-text [text]="'Active section: ' + activeSection()" [readonly]="true" />
            </app-demo-section>

            <app-demo-section
                heading="3. Wrapping grid"
                description="Pick a month: the indicator moves across rows and columns at once. Six columns re-flows the grid, and the indicator follows the active month to its new place."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Six columns"
                    [isChecked]="sixColumns()"
                    (checked)="sixColumns.set(true)"
                    (unchecked)="sixColumns.set(false)"
                />
                <div
                    class="indicator-host grid max-w-xl min-w-0 gap-1 p-1"
                    role="group"
                    aria-label="Month"
                    [class.grid-cols-4]="!sixColumns()"
                    [class.grid-cols-6]="sixColumns()"
                    [ngpGlidingIndicator]="month()"
                    ngpGlidingIndicatorTarget="[aria-pressed='true']"
                >
                    <mosaik-box class="indicator" aria-hidden="true" [highlighted]="true" [cornered]="true" />
                    @for (name of months; track name) {
                        <mosaik-button appearance="plain" fit="width" [label]="name" [attr.aria-pressed]="month() === name" (click)="month.set(name)" />
                    }
                </div>
                <mosaik-text [text]="'Active month: ' + month()" [readonly]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class GlidingIndicatorPageComponent {
    // #region Properties

    /**
     * The chosen range of the first group, `null` when nothing is chosen.
     */
    protected readonly range = signal<string | null>('week');

    /**
     * Whether the buttons of the first group show their long labels.
     */
    protected readonly longLabels = signal(false);

    /**
     * The ranges of the first group.
     */
    protected readonly ranges: ReadonlyArray<{ readonly value: string; readonly label: string; readonly longLabel: string }> = [
        { value: 'day', label: 'Day', longLabel: 'Single day' },
        { value: 'week', label: 'Week', longLabel: 'Working week' },
        { value: 'month', label: 'Month', longLabel: 'Calendar month' },
        { value: 'year', label: 'Year', longLabel: 'Whole year' },
    ];

    /**
     * Describes the identity bound to the first group.
     */
    protected readonly rangeReport = computed(() => {
        const range = this.range();
        return range === null ? 'Nothing is active: the directive removed data-ngp-indicator and the indicator is hidden.' : `Active range: ${range}.`;
    });

    /**
     * The sections of the second group.
     */
    protected readonly sections: ReadonlyArray<{ readonly label: string; readonly icon: string }> = [
        { label: 'Overview', icon: 'home' },
        { label: 'Tasks', icon: 'list-task' },
        { label: 'Files', icon: 'folder' },
        { label: 'Activity', icon: 'clock' },
        { label: 'Settings', icon: 'settings' },
    ];

    /**
     * The index of the active section of the second group.
     */
    protected readonly sectionIndex = signal(0);

    /**
     * The label of the active section of the second group.
     */
    protected readonly activeSection = computed(() => this.sections[this.sectionIndex()]?.label ?? '');

    /**
     * Whether the second group spaces its items further apart.
     */
    protected readonly roomy = signal(false);

    /**
     * The months of the third group.
     */
    protected readonly months: ReadonlyArray<string> = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    /**
     * The active month of the third group.
     */
    protected readonly month = signal('Mar');

    /**
     * Whether the third group lays the months out in six columns.
     */
    protected readonly sixColumns = signal(false);

    // #endregion

    // #region Methods

    /**
     * Moves the active section of the second group by one step.
     */
    protected moveSection(step: number): void {
        this.sectionIndex.update((index) => Math.min(this.sections.length - 1, Math.max(0, index + step)));
    }

    // #endregion
}
