// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DividerComponent } from '@pixel-brewery/mosaik-elements-angular/components/divider';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-button';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AnimationPlayer } from '@pixel-brewery/mosaik-elements-foundation/animations';
import type { Appearance } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { command, CommandDirective, type Command } from '@pixel-brewery/ngpel-mvp';
import { PagePathComponent, PagePathOutletComponent, PagePathRegistry, PageToolbarComponent, type IPagePathLevel } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

const PATH_LABELS = ['Workspace', 'Projects', 'Spring release', 'Settings'];
const UNAVAILABLE_LEVEL = 1;

/**
 * The page path and the page toolbar, one section per use case:
 *
 * - `ngp-page-path` declaring the path of a page and `ngp-page-path-outlet` rendering it as a breadcrumb or as a
 *   compact parent and title, including a nested declaration that replaces the path while it is mounted;
 * - the outlet in its header layout;
 * - `ngp-page-toolbar` with start and end actions that move into an overflow menu in its compact layout.
 */
@Component({
    selector: 'app-page-path-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        DividerComponent,
        PagePathComponent,
        PagePathOutletComponent,
        PageToolbarComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleButtonComponent,
        ToggleSwitchComponent,
    ],
    providers: [PagePathRegistry, { provide: AnimationPlayer, useFactory: () => new AnimationPlayer() }],
    template: `
        <app-demo-page
            heading="Page path and toolbar"
            description="A page declares its path with ngp-page-path; the shell renders the latest mounted declaration with ngp-page-path-outlet. The page toolbar hosts the actions of a page and moves secondary actions into a menu when space is short. This page keeps its own path registry, so the showcase shell is not affected."
        >
            <ngp-page-path [levels]="levels()" />
            @if (nestedPath()) {
                <ngp-page-path [levels]="nestedLevels" />
            }

            <app-demo-section
                heading="1. Declared path and outlet"
                description="Choose how deep the current page is and click a parent level to go up. Projects can be made unavailable; its level then is not a link. Compact shows only the parent and the current page. Mounting the dialog path shows that the latest declaration wins until it is removed."
            >
                <mosaik-segment appDemoControls aria-label="Current page">
                    @for (label of pathLabels; track label; let index = $index) {
                        <mosaik-segment-item [label]="label" [value]="label" [isChecked]="depth() === index + 1" (checked)="depth.set(index + 1)" />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Path layout">
                    @for (option of compactModes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="compactMode() === option.value"
                            (checked)="compactMode.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Loading" [isChecked]="loading()" (checked)="loading.set(true)" (unchecked)="loading.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Animate levels"
                    [isChecked]="animate()"
                    (checked)="animate.set(true)"
                    (unchecked)="animate.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Projects unavailable"
                    [isChecked]="projectsUnavailable()"
                    (checked)="projectsUnavailable.set(true)"
                    (unchecked)="projectsUnavailable.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Dialog path mounted"
                    [isChecked]="nestedPath()"
                    (checked)="nestedPath.set(true)"
                    (unchecked)="nestedPath.set(false)"
                />
                <mosaik-card class="block min-w-0">
                    <div class="flex min-w-0 flex-col gap-3 p-2">
                        <ngp-page-path-outlet
                            #outlet
                            ariaLabel="Page path"
                            backLabel="Back to the parent page"
                            [compact]="compact()"
                            [isLoading]="loading()"
                            [animateLevels]="animate()"
                        />
                        <mosaik-text [text]="activation()" [readonly]="true" [wrap]="true" />
                        <mosaik-text
                            [text]="
                                'Current: ' +
                                (outlet.current()?.label ?? 'none') +
                                '; parent: ' +
                                (outlet.parent()?.label ?? 'none') +
                                '; isCompact is ' +
                                outlet.isCompact() +
                                '.'
                            "
                            [readonly]="true"
                            [wrap]="true"
                        />
                    </div>
                </mosaik-card>
            </app-demo-section>

            <app-demo-section
                heading="2. Header layout"
                description="The same path in the header layout: a divider separates it from the brand, long paths truncate from the middle and the compact form shows a back link labelled with its parent above the page title."
            >
                <mosaik-card class="block min-w-0">
                    <div class="flex h-14 min-w-0 items-center gap-4 px-4">
                        <mosaik-text text="Atlas" />
                        <ngp-page-path-outlet class="min-w-0 flex-1" headerLayout backLabel="Back to {0}" [compact]="compact()" [isLoading]="loading()" />
                    </div>
                </mosaik-card>
            </app-demo-section>

            <app-demo-section
                heading="3. Page toolbar"
                description="In the compact layout every secondary start action moves into the More menu, and end actions follow while the toolbar still overflows. The primary action, link buttons and actions marked to stay remain visible. A menu choice activates the original control. Archive is gated by a command."
            >
                <mosaik-segment appDemoControls aria-label="Toolbar layout">
                    @for (option of compactModes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="toolbarMode() === option.value"
                            (checked)="toolbarMode.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="More button appearance">
                    @for (option of moreAppearances; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="moreAppearance() === option.value"
                            (checked)="moreAppearance.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Narrow container"
                    [isChecked]="narrow()"
                    (checked)="narrow.set(true)"
                    (unchecked)="narrow.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Icon-only More button"
                    [isChecked]="moreIconOnly()"
                    (checked)="moreIconOnly.set(true)"
                    (unchecked)="moreIconOnly.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Short primary label"
                    [isChecked]="shortPrimary()"
                    (checked)="shortPrimary.set(true)"
                    (unchecked)="shortPrimary.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Archive allowed"
                    [isChecked]="archiveAllowed()"
                    (checked)="archiveAllowed.set(true)"
                    (unchecked)="archiveAllowed.set(false)"
                />
                <div class="min-w-0" [style.max-width.px]="narrow() ? 380 : null">
                    <ngp-page-toolbar
                        #toolbar
                        ariaLabel="Project actions"
                        moreActionsLabel="More project actions"
                        [compact]="toolbarCompact()"
                        [moreActionsIconOnly]="moreIconOnly()"
                        [moreActionsAppearance]="moreAppearance()"
                        [compactPrimaryLabel]="shortPrimary() ? 'New' : undefined"
                    >
                        <mosaik-button slot="start" variant="primary" label="Create project" icon="add" (click)="toolbarReport.set('Create project')" />
                        <mosaik-button slot="start" appearance="plain" label="Import" icon="upload" (click)="toolbarReport.set('Import')" />
                        <mosaik-divider slot="start" orientation="vertical" />
                        <mosaik-toggle-button
                            slot="start"
                            appearance="plain"
                            label="Starred only"
                            icon="star"
                            [isChecked]="starredOnly()"
                            (checked)="onStarred(true)"
                            (unchecked)="onStarred(false)"
                        />
                        <mosaik-button slot="end" appearance="plain" label="Share" icon="share" (click)="toolbarReport.set('Share')" />
                        <mosaik-button slot="end" appearance="plain" label="Export" icon="download" (click)="toolbarReport.set('Export')" />
                        <mosaik-button slot="end" appearance="plain" label="Archive" icon="folder" [ngpCommand]="{ click: archiveCommand }" />
                        <mosaik-button slot="end" appearance="plain" label="Guide" icon="link" href="https://angular.dev/overview" target="_blank" />
                        <mosaik-button
                            slot="end"
                            data-ngp-toolbar-keep
                            appearance="plain"
                            icon="settings"
                            aria-label="Project settings"
                            (click)="toolbarReport.set('Project settings')"
                        />
                    </ngp-page-toolbar>
                </div>
                <mosaik-text [text]="'isCompact is ' + toolbar.isCompact() + '. Last action: ' + toolbarReport() + '.'" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class PagePathPageComponent {
    // #region Fields

    private readonly _lastActivated = signal<string | null>(null);

    // #endregion

    // #region Properties

    /**
     * The labels of the sample hierarchy, outermost first.
     */
    protected readonly pathLabels = PATH_LABELS;

    /**
     * How many levels deep the current sample page is.
     */
    protected readonly depth = signal(PATH_LABELS.length);

    /**
     * Whether the Projects level cannot be navigated to.
     */
    protected readonly projectsUnavailable = signal(false);

    /**
     * Whether the outlets show their loading placeholder.
     */
    protected readonly loading = signal(false);

    /**
     * Whether the first outlet animates changed levels.
     */
    protected readonly animate = signal(true);

    /**
     * Whether the nested dialog path is mounted.
     */
    protected readonly nestedPath = signal(false);

    /**
     * How the outlets choose between the full and the compact path.
     */
    protected readonly compactMode = signal<'auto' | 'wide' | 'compact'>('wide');

    /**
     * The selectable layout modes of the outlets and the toolbar.
     */
    protected readonly compactModes: ReadonlyArray<{ readonly value: 'auto' | 'wide' | 'compact'; readonly label: string }> = [
        { value: 'wide', label: 'Wide' },
        { value: 'compact', label: 'Compact' },
        { value: 'auto', label: 'Breakpoint' },
    ];

    /**
     * The compact input of the outlets: `null` follows the application breakpoint.
     */
    protected readonly compact = computed(() => toCompact(this.compactMode()));

    /**
     * The path of the sample page.
     */
    protected readonly levels = computed<ReadonlyArray<IPagePathLevel>>(() =>
        PATH_LABELS.slice(0, this.depth()).map((label, index) => ({
            label,
            navigate: () => this.activateLevel(index, label),
            disabled: index === UNAVAILABLE_LEVEL && this.projectsUnavailable(),
        })),
    );

    /**
     * The path a dialog declares while it is mounted.
     */
    protected readonly nestedLevels: ReadonlyArray<IPagePathLevel> = [
        { label: 'Spring release', navigate: () => this.nestedPath.set(false) },
        { label: 'Invite people' },
    ];

    /**
     * Describes the parent level activated last.
     */
    protected readonly activation = computed(() => {
        const label = this._lastActivated();
        return label === null ? 'No parent level has been activated yet.' : `${label} was activated.`;
    });

    /**
     * How the toolbar chooses between its full and its compact layout.
     */
    protected readonly toolbarMode = signal<'auto' | 'wide' | 'compact'>('compact');

    /**
     * The compact input of the toolbar: `null` follows the application breakpoint.
     */
    protected readonly toolbarCompact = computed(() => toCompact(this.toolbarMode()));

    /**
     * Whether the toolbar is squeezed into a narrow container.
     */
    protected readonly narrow = signal(true);

    /**
     * Whether the More button shows its label as a tooltip only.
     */
    protected readonly moreIconOnly = signal(false);

    /**
     * The appearance of the More button.
     */
    protected readonly moreAppearance = signal<Appearance>('plain');

    /**
     * The selectable More button appearances.
     */
    protected readonly moreAppearances: ReadonlyArray<{ readonly value: Appearance; readonly label: string }> = [
        { value: 'plain', label: 'Plain' },
        { value: 'outline', label: 'Outline' },
        { value: 'soft', label: 'Soft' },
    ];

    /**
     * Whether the primary action uses a short label in the compact layout.
     */
    protected readonly shortPrimary = signal(true);

    /**
     * Whether the archive command can run.
     */
    protected readonly archiveAllowed = signal(true);

    /**
     * Whether the starred filter is on.
     */
    protected readonly starredOnly = signal(false);

    /**
     * The toolbar action activated last.
     */
    protected readonly toolbarReport = signal('none');

    /**
     * Archives the project while the archive switch allows it.
     */
    protected readonly archiveCommand: Command<void> = command<void>(() => this.toolbarReport.set('Archive'), this.archiveAllowed);

    // #endregion

    // #region Methods

    /**
     * Navigates the sample page to a parent level.
     */
    private activateLevel(index: number, label: string): void {
        this.depth.set(index + 1);
        this._lastActivated.set(label);
    }

    /**
     * Applies the starred filter toggle.
     *
     * @param checked Whether the filter is on.
     */
    protected onStarred(checked: boolean): void {
        this.starredOnly.set(checked);
        this.toolbarReport.set(checked ? 'Starred only on' : 'Starred only off');
    }

    // #endregion
}

/**
 * Maps a layout mode to the compact input of the outlet and the toolbar.
 */
function toCompact(mode: 'auto' | 'wide' | 'compact'): boolean | null {
    return mode === 'auto' ? null : mode === 'compact';
}
