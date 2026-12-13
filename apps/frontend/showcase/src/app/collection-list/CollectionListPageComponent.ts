// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import {
    CollectionListComponent,
    CollectionListEmptyDirective,
    CollectionListItemDirective,
    LookupPipe,
    type ICollectionListMenu,
    type ICollectionListMenuSelection,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import type { IProjectItem } from './IProjectItem';
import { PROJECT_ITEMS } from './PROJECT_ITEMS';

// #endregion

const SORT_MENU = 'sort';
const VIEW_MENU = 'view';
const SORT_BY_UPDATE = 'updated';
const SORT_BY_NAME = 'name';
const SHOW_ARCHIVED = 'archived';

/**
 * `ngp-collection-list` with its row and empty templates, one section per use case:
 *
 * - the rows the list manages and the rows the template renders itself, in the full and the compact presentation, while
 *   loading and when the collection is empty;
 * - the header menus and the option the person activated.
 */
@Component({
    selector: 'app-collection-list-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ChipComponent,
        CollectionListComponent,
        CollectionListEmptyDirective,
        CollectionListItemDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        LookupPipe,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Collection list"
            description="A titled list of collection items. The host renders each item through a template; the list adds the header with its menus, the loading placeholders, the empty state and the row activation."
        >
            <app-demo-section
                heading="1. Rows and states"
                description="Managed rows are list items the list renders and activates on click; without them the template renders its own list items. Compact drops the header."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Managed rows"
                    [isChecked]="managedRows()"
                    (checked)="managedRows.set(true)"
                    (unchecked)="managedRows.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="Compact" [isChecked]="compact()" (checked)="compact.set(true)" (unchecked)="compact.set(false)" />
                <mosaik-toggle-switch appDemoControls label="Loading" [isChecked]="loading()" (checked)="loading.set(true)" (unchecked)="loading.set(false)" />
                <mosaik-toggle-switch appDemoControls label="Empty" [isChecked]="empty()" (checked)="empty.set(true)" (unchecked)="empty.set(false)" />
                <ngp-collection-list
                    heading="Projects"
                    headingIcon="folder"
                    listLabel="Projects"
                    [items]="stateItems()"
                    [isLoading]="loading()"
                    [compact]="compact()"
                    [useManagedRows]="managedRows()"
                    (itemActivated)="activated.set($event)"
                >
                    <ng-template [ngpCollectionListItem]="stateItems()" let-project>
                        @if (managedRows() || compact()) {
                            <div class="flex min-w-0 flex-1 items-center justify-between gap-3">
                                <div class="flex min-w-0 flex-col">
                                    <mosaik-text [text]="project.name" [truncate]="true" />
                                    <mosaik-text [text]="project.owner + ' · ' + project.updated" [readonly]="true" [truncate]="true" />
                                </div>
                                <mosaik-chip
                                    [label]="project.status"
                                    size="small"
                                    appearance="soft"
                                    [variant]="project.status | ngpLookup: statusVariants : 'neutral'"
                                />
                            </div>
                        } @else {
                            <li class="flex min-w-0 items-center justify-between gap-3 px-2 py-2">
                                <div class="flex min-w-0 flex-col">
                                    <mosaik-text [text]="project.name" [truncate]="true" />
                                    <mosaik-text [text]="project.owner + ' · ' + project.updated" [readonly]="true" [truncate]="true" />
                                </div>
                                <mosaik-chip
                                    [label]="project.status"
                                    size="small"
                                    appearance="soft"
                                    [variant]="project.status | ngpLookup: statusVariants : 'neutral'"
                                />
                            </li>
                        }
                    </ng-template>
                    <ng-template ngpCollectionListEmpty>
                        <mosaik-empty-state icon="folder" header="No projects yet" content="Projects you create or join appear here." />
                    </ng-template>
                </ngp-collection-list>
                <mosaik-text [text]="activation()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Header menus"
                description="Each menu is a dropdown in the header; the list reports the activated option and the host updates the checked state."
            >
                <ngp-collection-list
                    heading="Projects"
                    headingIcon="folder"
                    listLabel="Sorted projects"
                    [items]="menuItems()"
                    [menus]="menus()"
                    [useManagedRows]="true"
                    (menuOptionActivated)="onMenuOption($event)"
                >
                    <ng-template [ngpCollectionListItem]="menuItems()" let-project>
                        <div class="flex min-w-0 flex-1 items-center justify-between gap-3">
                            <mosaik-text [text]="project.name" [truncate]="true" />
                            <mosaik-text [text]="project.updated" [readonly]="true" />
                        </div>
                    </ng-template>
                </ngp-collection-list>
                <mosaik-text [text]="menuSelection()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class CollectionListPageComponent {
    // #region Fields

    private readonly _sortBy = signal<string>(SORT_BY_UPDATE);
    private readonly _showArchived = signal(false);
    private readonly _lastSelection = signal<ICollectionListMenuSelection | undefined>(undefined);

    // #endregion

    // #region Properties

    /**
     * Whether the list of the first section renders and activates the rows itself.
     */
    protected readonly managedRows = signal(true);

    /**
     * Whether the list of the first section uses its compact presentation.
     */
    protected readonly compact = signal(false);

    /**
     * Whether the list of the first section shows its loading placeholders.
     */
    protected readonly loading = signal(false);

    /**
     * Whether the collection of the first section is empty.
     */
    protected readonly empty = signal(false);

    /**
     * The project activated last in the first section.
     */
    protected readonly activated = signal<IProjectItem | undefined>(undefined);

    /**
     * The status chip variant of each project status.
     */
    protected readonly statusVariants: Readonly<Record<IProjectItem['status'], Variant>> = { Active: 'success', Paused: 'warning', Archived: 'neutral' };

    /**
     * The items of the first section.
     */
    protected readonly stateItems = computed(() => (this.empty() ? [] : PROJECT_ITEMS));

    /**
     * Describes the project activated last.
     */
    protected readonly activation = computed(() => {
        const project = this.activated();
        return project ? `itemActivated reported "${project.name}".` : 'Click a managed row to activate it.';
    });

    /**
     * The items of the second section, sorted and filtered as its menus choose.
     */
    protected readonly menuItems = computed(() => {
        const items = PROJECT_ITEMS.filter((project) => this._showArchived() || project.status !== 'Archived');
        return this._sortBy() === SORT_BY_NAME ? [...items].sort((left, right) => left.name.localeCompare(right.name)) : items;
    });

    /**
     * The header menus of the second section with their checked options.
     */
    protected readonly menus = computed<ReadonlyArray<ICollectionListMenu>>(() => [
        {
            id: SORT_MENU,
            label: 'Sort',
            options: [
                { id: SORT_BY_UPDATE, label: 'Last updated', checked: this._sortBy() === SORT_BY_UPDATE },
                { id: SORT_BY_NAME, label: 'Name', checked: this._sortBy() === SORT_BY_NAME },
            ],
        },
        { id: VIEW_MENU, label: 'View', options: [{ id: SHOW_ARCHIVED, label: 'Show archived', checked: this._showArchived() }] },
    ]);

    /**
     * Describes the menu option activated last.
     */
    protected readonly menuSelection = computed(() => {
        const selection = this._lastSelection();
        return selection ? `menuOptionActivated reported option "${selection.optionId}" of menu "${selection.menuId}".` : 'Open a menu and choose an option.';
    });

    // #endregion

    // #region Methods

    /**
     * Applies an activated header menu option.
     */
    protected onMenuOption(selection: ICollectionListMenuSelection): void {
        this._lastSelection.set(selection);
        if (selection.menuId === SORT_MENU) {
            this._sortBy.set(selection.optionId);
        } else if (selection.optionId === SHOW_ARCHIVED) {
            this._showArchived.update((shown) => !shown);
        }
    }

    // #endregion
}
