// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import {
    TableBodyCellComponent,
    TableBodyComponent,
    TableBodyRowComponent,
    TableComponent,
    TableHeaderCellComponent,
    TableHeaderComponent,
    TableHeaderRowComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/table';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AnimationPreset, type IAnimationReferenceMetadata } from '@pixel-brewery/mosaik-elements';
import { ActionStripComponent, ActionStripContentDirective, ActionStripTriggerDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import type { IStripProject } from './IStripProject';
import { STRIP_PROJECTS } from './STRIP_PROJECTS';

// #endregion

type StripMotion = 'theme' | 'pop' | 'blur' | 'slide';

const MOTIONS: Readonly<Record<StripMotion, { readonly enter: IAnimationReferenceMetadata | null; readonly exit: IAnimationReferenceMetadata | null }>> = {
    theme: { enter: null, exit: null },
    pop: { enter: AnimationPreset.popIn, exit: AnimationPreset.popOut },
    blur: { enter: AnimationPreset.blurFadeIn, exit: AnimationPreset.blurFadeOut },
    slide: { enter: AnimationPreset.fadeSlideIn, exit: AnimationPreset.fadeSlideOut },
};

const TABLE_COMPONENTS = [
    TableBodyCellComponent,
    TableBodyComponent,
    TableBodyRowComponent,
    TableComponent,
    TableHeaderCellComponent,
    TableHeaderComponent,
    TableHeaderRowComponent,
];

/**
 * `ngp-action-strip` with its content template and trigger, one section per use case:
 *
 * - a strip on list items that pass their value explicitly, with its motion, a nested popover menu and items that do
 *   not show the strip;
 * - a strip on a Mosaik data table, where the trigger resolves the hovered row by itself.
 */
@Component({
    selector: 'app-action-strip-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ActionStripComponent,
        ActionStripContentDirective,
        ActionStripTriggerDirective,
        CardComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        MenuItemComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        ...TABLE_COMPONENTS,
    ],
    template: `
        <app-demo-page
            heading="Action strip"
            description="A small row of actions that appears at the top end of the item under the pointer or holding keyboard focus. One strip serves every item; its template receives the value of the active item."
        >
            <app-demo-section
                heading="1. Strip on list items"
                description="Hover a project or move the focus to it with Tab. The strip offers edit, duplicate and share, plus a More menu that stays open while you choose. Choose the motion of the strip, or keep the archived project from showing it."
            >
                <mosaik-segment appDemoControls aria-label="Strip motion">
                    @for (option of motions; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="motion() === option.value"
                            (checked)="motion.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="No strip on archived projects"
                    [isChecked]="disableArchived()"
                    (checked)="disableArchived.set(true)"
                    (unchecked)="disableArchived.set(false)"
                />
                <ngp-action-strip #rowStrip [enter]="animation().enter" [exit]="animation().exit">
                    <ng-template ngpActionStripContent let-project>
                        <mosaik-menu-item icon="edit" [attr.aria-label]="labelFor('Edit', project)" (activated)="onAction('Edit', project)" />
                        <mosaik-menu-item icon="copy" [attr.aria-label]="labelFor('Duplicate', project)" (activated)="onAction('Duplicate', project)" />
                        <mosaik-menu-item icon="share" [attr.aria-label]="labelFor('Share', project)" (activated)="onAction('Share', project)" />
                        <mosaik-menu-item icon="more-horizontal" menuMode="popover" [attr.aria-label]="labelFor('More actions for', project)">
                            <mosaik-menu-item slot="submenu" label="Move to archive" icon="folder" (activated)="onAction('Move to archive', project)" />
                            <mosaik-menu-item slot="submenu" label="Delete" icon="trash" (activated)="onAction('Delete', project)" />
                        </mosaik-menu-item>
                    </ng-template>
                </ngp-action-strip>
                <div class="flex min-w-0 flex-col gap-2">
                    @for (project of projects; track project.id) {
                        <mosaik-card
                            class="block min-w-0"
                            tabindex="0"
                            [ngpActionStripTriggerFor]="rowStrip"
                            [ngpActionStripValue]="project"
                            [ngpActionStripDisabled]="disableArchived() && project.status === 'Archived'"
                        >
                            <div class="flex min-w-0 flex-col gap-1 p-1">
                                <div class="flex min-w-0 items-center gap-2">
                                    <mosaik-text [text]="project.name" [truncate]="true" />
                                    <mosaik-chip
                                        [label]="project.status"
                                        size="small"
                                        appearance="soft"
                                        [variant]="project.status === 'Active' ? 'success' : 'neutral'"
                                    />
                                </div>
                                <mosaik-text [text]="project.owner + ' · ' + project.updated" [readonly]="true" [truncate]="true" />
                            </div>
                        </mosaik-card>
                    }
                </div>
                <mosaik-text [text]="report()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Strip on a data table"
                description="The trigger sits on the whole table and passes no value: it takes the value of the body row under the pointer, across the table's shadow roots."
            >
                <ngp-action-strip #tableStrip>
                    <ng-template ngpActionStripContent let-project>
                        <mosaik-menu-item icon="eye" [attr.aria-label]="labelFor('Open', project)" (activated)="onAction('Open', project)" />
                        <mosaik-menu-item icon="link" [attr.aria-label]="labelFor('Copy link to', project)" (activated)="onAction('Copy link to', project)" />
                    </ng-template>
                </ngp-action-strip>
                <mosaik-table [ngpActionStripTriggerFor]="tableStrip">
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Project" />
                            <mosaik-table-header-cell text="Owner" />
                            <mosaik-table-header-cell text="Updated" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        @for (project of projects; track project.id) {
                            <mosaik-table-body-row [value]="project">
                                <mosaik-table-body-cell [text]="project.name" />
                                <mosaik-table-body-cell [text]="project.owner" />
                                <mosaik-table-body-cell [text]="project.updated" />
                            </mosaik-table-body-row>
                        }
                    </mosaik-table-body>
                </mosaik-table>
                <mosaik-text [text]="report()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ActionStripPageComponent {
    // #region Fields

    private readonly _lastAction = signal<string | null>(null);

    // #endregion

    // #region Properties

    /**
     * The projects of both samples.
     */
    protected readonly projects = STRIP_PROJECTS;

    /**
     * The motion of the list strip.
     */
    protected readonly motion = signal<StripMotion>('theme');

    /**
     * The selectable strip motions.
     */
    protected readonly motions: ReadonlyArray<{ readonly value: StripMotion; readonly label: string }> = [
        { value: 'theme', label: 'Theme' },
        { value: 'pop', label: 'Pop' },
        { value: 'blur', label: 'Blur' },
        { value: 'slide', label: 'Slide' },
    ];

    /**
     * The enter and exit animation of the chosen motion.
     */
    protected readonly animation = computed(() => MOTIONS[this.motion()]);

    /**
     * Whether archived projects do not show the strip.
     */
    protected readonly disableArchived = signal(false);

    /**
     * Describes the action activated last.
     */
    protected readonly report = computed(() => this._lastAction() ?? 'No strip action has been activated yet.');

    // #endregion

    // #region Methods

    /**
     * Builds the accessible name of a strip action for the active project.
     *
     * @param action The action name.
     * @param value The value the strip received.
     * @returns The accessible name.
     */
    protected labelFor(action: string, value: unknown): string {
        return isStripProject(value) ? `${action} ${value.name}` : action;
    }

    /**
     * Records a strip action.
     *
     * @param action The action name.
     * @param value The value the strip received.
     */
    protected onAction(action: string, value: unknown): void {
        const name = isStripProject(value) ? value.name : 'an unknown item';
        this._lastAction.set(`${action} was activated for ${name}.`);
    }

    // #endregion
}

/**
 * Tells whether a strip value is a sample project.
 */
function isStripProject(value: unknown): value is IStripProject {
    return typeof value === 'object' && value !== null && 'name' in value && 'owner' in value;
}
