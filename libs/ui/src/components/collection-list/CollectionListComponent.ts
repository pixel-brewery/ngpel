// #region Imports

import { NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    contentChild,
    input,
    output,
    TemplateRef,
    type InputSignal,
    type OutputEmitterRef,
    type Signal,
} from '@angular/core';
import {
    ButtonComponent,
    type ContextMenuComponent,
    DividerComponent,
    DropDownButtonComponent,
    IconComponent,
    IconNameDirective,
    ListComponent,
    ListItemComponent,
    MenuComponent,
    MenuItemComponent,
    SkeletonComponent,
} from '@pixel-brewery/mosaik-elements-angular';
import { ContextMenuTriggerDirective, ContextMenuValueDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/context-menu';
import type { ContextMenuElement, Variant } from '@pixel-brewery/mosaik-elements-foundation';
import { StopEventPropagationDirective } from '../../directives/stop-event-propagation/StopEventPropagationDirective';
import { CollectionListEmptyDirective } from './CollectionListEmptyDirective';
import { CollectionListItemDirective } from './CollectionListItemDirective';
import type { ICollectionListItemContext } from './ICollectionListItemContext';
import type { ICollectionListMenu } from './ICollectionListMenu';
import type { ICollectionListMenuSelection } from './ICollectionListMenuSelection';

// #endregion

/**
 * Renders a collection heading and menus above caller-templated rows in one scrolling region.
 *
 * @typeParam T - Collection item type.
 * @public
 */
@Component({
    selector: 'ngp-collection-list',
    host: {
        class: 'flex min-h-0 w-full flex-col',
        '[class.flex-1]': '!compact()',
        '[class.h-full]': 'compact()',
        '[class.min-w-0]': 'compact()',
        '[attr.role]': 'compact() ? null : "region"',
        '[attr.aria-busy]': '(!compact() && isLoading()) || null',
    },
    imports: [
        ButtonComponent,
        ContextMenuTriggerDirective,
        ContextMenuValueDirective,
        DividerComponent,
        DropDownButtonComponent,
        IconComponent,
        IconNameDirective,
        ListComponent,
        ListItemComponent,
        MenuComponent,
        MenuItemComponent,
        NgTemplateOutlet,
        SkeletonComponent,
        StopEventPropagationDirective,
    ],
    styles: `
        .ngp-collection-row {
            display: flex;
            align-items: center;
            gap: var(--mosaik-layout-space);
            &.gap-2 {
                gap: 0.5rem;
            }
            min-width: 0;
            width: 100%;
        }
        .ngp-collection-row-body {
            flex: 1;
            min-width: 0;
        }
        mosaik-list:not(.collection-view) {
            flex: 1;
            min-height: 0;
            overflow: auto;
        }
    `,
    template: `
        <ng-template #footer><ng-content select="[slot=footer]" /></ng-template>
        @if (!compact()) {
            <div
                part="header"
                class="flex min-h-13 flex-none min-w-0 items-center justify-between gap-2 px-2 py-2 max-[44rem]:h-auto max-[44rem]:flex-col max-[44rem]:items-start"
            >
                <div part="header-heading" class="flex min-w-0 items-center gap-2">
                    @if (headingIcon(); as icon) {
                        <mosaik-icon part="heading-icon" [icon]="icon" [appearance]="'plain'" [variant]="headingIconVariant()" [size]="'small'" />
                    }
                    <strong part="heading">{{ heading() }}</strong>
                </div>
                @if (menus().length) {
                    <div part="menus" class="flex min-w-0 items-center gap-2 max-[44rem]:w-full max-[44rem]:justify-end">
                        @for (menu of menus(); track menu.id) {
                            <mosaik-dropdown-button
                                #menuButton
                                part="menu"
                                [attr.test-id]="menu.testId ?? null"
                                [label]="menu.label"
                                [appearance]="'plain'"
                                [dropDownPlacement]="'bottom-end'"
                            >
                                <mosaik-menu>
                                    @for (option of menu.options; track option.id) {
                                        <mosaik-menu-item
                                            part="menu-option"
                                            [attr.test-id]="option.testId ?? null"
                                            [label]="option.label"
                                            [isChecked]="option.checked"
                                            (activated)="onMenuOptionActivated(menu.id, option.id, menuButton)"
                                        />
                                    }
                                </mosaik-menu>
                            </mosaik-dropdown-button>
                        }
                    </div>
                }
            </div>
        }
        <ng-content />
        @if (isLoading() || managedRows()) {
            <mosaik-list
                [attr.part]="compact() ? 'list' : null"
                [class.collection-view]="compact()"
                [class.h-full]="compact()"
                [class.min-h-0]="compact()"
                [animateChanges]="animateChanges()"
                [attr.aria-label]="listLabel()"
                [attr.aria-busy]="(compact() && isLoading()) || null"
            >
                @if (isLoading()) {
                    @for (placeholder of placeholders(); track placeholder; let last = $last) {
                        <mosaik-list-item part="placeholder" [disabled]="true" aria-hidden="true">
                            @if (compact()) {
                                <div part="placeholder-content" class="flex w-full min-w-0 flex-col gap-1">
                                    <mosaik-skeleton
                                        [width]="'64%'"
                                        [height]="'16px'"
                                        [shimmer]="true"
                                        style="--skeleton-background-color: var(--mosaik-scheme-highlight)"
                                    />
                                    <mosaik-skeleton
                                        [width]="'40%'"
                                        [height]="'12px'"
                                        [shimmer]="true"
                                        style="--skeleton-background-color: var(--mosaik-scheme-highlight)"
                                    />
                                </div>
                            } @else {
                                <mosaik-skeleton width="65%" height="1rem" [shimmer]="true" />
                            }
                        </mosaik-list-item>
                        @if (!last) {
                            <mosaik-divider />
                        }
                    }
                } @else if (items().length === 0 && emptyTemplate(); as empty) {
                    <div slot="empty"><ng-container [ngTemplateOutlet]="empty" /></div>
                } @else if (itemTemplate(); as rowTemplate) {
                    @for (item of items(); track itemKey()(item); let last = $last) {
                        <mosaik-list-item
                            part="item"
                            [value]="item"
                            [attr.data-ngp-collection-item]="itemKey()(item)"
                            [attr.test-id]="itemTestIdPrefix() ? itemTestIdPrefix() + '-' + itemKey()(item) : null"
                            [mosaikContextMenuFor]="compact() ? null : contextMenu()"
                            [mosaikContextMenuValue]="item"
                            (click)="itemActivated.emit(item)"
                        >
                            <div class="ngp-collection-row" [class.gap-2]="compact()">
                                <div class="ngp-collection-row-body">
                                    <ng-container *ngTemplateOutlet="rowTemplate; context: { $implicit: item, index: $index }" />
                                </div>
                                @if (contextMenu(); as context) {
                                    <mosaik-button
                                        part="actions"
                                        appearance="plain"
                                        [class.shrink-0]="compact()"
                                        [attr.test-id]="itemTestIdPrefix() ? itemTestIdPrefix() + '-actions-' + itemKey()(item) : null"
                                        [label]="compact() ? undefined : contextMenuLabel()"
                                        [iconName]="compact() ? 'more-horizontal' : undefined"
                                        [attr.aria-label]="compact() ? contextMenuLabel() : null"
                                        [ngpStopEventPropagation]="compact() ? true : ['click']"
                                        [mosaikContextMenuFor]="context"
                                        [mosaikContextMenuOpenOnClick]="true"
                                    />
                                }
                            </div>
                        </mosaik-list-item>
                        @if (!last) {
                            <mosaik-divider />
                        }
                    }
                }
                @if (compact()) {
                    <ng-container [ngTemplateOutlet]="footer" />
                }
            </mosaik-list>
        } @else if (itemTemplate(); as rowTemplate) {
            @if (items().length || !emptyTemplate()) {
                <ul part="list" class="m-0 min-h-0 flex-1 list-none overflow-x-hidden overflow-y-auto overscroll-contain p-0" [attr.aria-label]="listLabel()">
                    @for (item of items(); track itemKey()(item)) {
                        <ng-container *ngTemplateOutlet="rowTemplate; context: { $implicit: item, index: $index }" />
                    }
                </ul>
            } @else {
                <ng-container *ngTemplateOutlet="emptyTemplate() ?? null" />
            }
        }
        @if (!compact()) {
            <ng-container [ngTemplateOutlet]="footer" />
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionListComponent<T> {
    // #region Fields
    protected readonly placeholders = computed(() => Array.from({ length: this.compact() ? 6 : 5 }, (_, index) => index));
    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * Ordered collection items.
     *
     * @public
     * @readonly
     */
    public readonly items: InputSignal<ReadonlyArray<T>> = input.required<ReadonlyArray<T>>();

    /**
     * Resolves the stable key used to track each item.
     *
     * @public
     * @readonly
     */
    public readonly itemKey: InputSignal<(item: T) => number | string> = input<(item: T) => number | string>(readItemId);

    /**
     * Summary heading displayed above the collection.
     *
     * @public
     * @readonly
     */
    public readonly heading: InputSignal<string> = input<string>('');

    /**
     * Optional resolved Mosaik icon data displayed before the heading.
     *
     * @public
     * @readonly
     */
    public readonly headingIcon: InputSignal<string | undefined> = input<string>();

    /**
     * Visual variant of the optional heading icon.
     *
     * @public
     * @readonly
     */
    public readonly headingIconVariant: InputSignal<Variant> = input<Variant>('neutral');

    /**
     * Menus displayed beside the collection heading.
     *
     * @public
     * @readonly
     */
    public readonly menus: InputSignal<ReadonlyArray<ICollectionListMenu>> = input<ReadonlyArray<ICollectionListMenu>>([]);

    /**
     * Accessible name of the scrolling result list.
     *
     * @public
     * @readonly
     */
    public readonly listLabel: InputSignal<string> = input.required<string>();

    /** Replaces rows with loading placeholders and marks the list as busy. */
    public readonly isLoading = input(false);

    /** Renders full-width Mosaik rows and holds the footer inside the list. */
    public readonly compact = input(false);

    /**
     * Whether rows glide to their new places when the list changes, as the theme allows.
     *
     * @public
     * @readonly
     */
    public readonly animateChanges = input(false);

    /** Prefix for test identifiers on managed rows and their actions. */
    public readonly itemTestIdPrefix = input('');

    /** Gives each item a Mosaik row. Project its contents rather than a list item when enabled. */
    public readonly useManagedRows = input(false);

    /**
     * The Mosaik context menu of the managed rows: a template reference to a `mosaik-context-menu`, or the element.
     * Supplying one opts into managed rows and gives each row an actions button that opens the menu on click, also for
     * touch. Outside compact mode a right click, the context menu key or Shift+F10 on a row opens it as well. The menu
     * reports the item of the row it opens for, so its content follows that item through an
     * `ng-template[mosaikContextMenuContent]` inside its `mosaik-menu`.
     *
     * @example
     * ```html
     * <ngp-collection-list [items]="files" [listLabel]="'Files'" [contextMenu]="fileMenu">
     *   <ng-template ngpCollectionListItem let-file>{{ file.name }}</ng-template>
     * </ngp-collection-list>
     * <mosaik-context-menu #fileMenu>
     *   <mosaik-menu>
     *     <ng-template [mosaikContextMenuContent]="files" let-file>
     *       <mosaik-menu-item [label]="'Rename ' + file.name" (activated)="rename(file)" />
     *     </ng-template>
     *   </mosaik-menu>
     * </mosaik-context-menu>
     * ```
     *
     * @public
     * @readonly
     */
    public readonly contextMenu: InputSignal<ContextMenuComponent | ContextMenuElement | undefined> = input<ContextMenuComponent | ContextMenuElement>();

    /** Label for each visible context-menu trigger. */
    public readonly contextMenuLabel = input('Item actions');

    /** Emits the item activated in managed-row mode. */
    public readonly itemActivated = output<T>();

    /** Supplying a context menu opts into the managed Mosaik row contract. */
    protected readonly managedRows = computed(() => this.compact() || this.useManagedRows() || this.contextMenu() !== undefined);

    /**
     * Emits the menu and option identifiers activated by the user.
     *
     * @public
     * @readonly
     */
    public readonly menuOptionActivated: OutputEmitterRef<ICollectionListMenuSelection> = output<ICollectionListMenuSelection>();

    /**
     * Caller-provided row template.
     *
     * @protected
     * @readonly
     */
    protected readonly itemTemplate: Signal<TemplateRef<ICollectionListItemContext<T>> | undefined> = contentChild<
        CollectionListItemDirective<T>,
        TemplateRef<ICollectionListItemContext<T>>
    >(CollectionListItemDirective, { read: TemplateRef });

    /**
     * Caller-provided empty-state template.
     *
     * @protected
     * @readonly
     */
    protected readonly emptyTemplate: Signal<TemplateRef<unknown> | undefined> = contentChild(CollectionListEmptyDirective, { read: TemplateRef });

    // #endregion

    // #region Methods

    /**
     * Emits one menu selection and closes its dropdown.
     *
     * @param menuId - Identifier of the owning menu.
     * @param optionId - Identifier of the activated option.
     * @param menuButton - Dropdown button that owns the activated option.
     * @protected
     */
    protected onMenuOptionActivated(menuId: string, optionId: string, menuButton: DropDownButtonComponent): void {
        this.menuOptionActivated.emit({ menuId, optionId });
        menuButton.invoke('close');
    }

    // #endregion
}

function readItemId(item: unknown): number | string {
    const id = typeof item === 'object' && item !== null ? (item as { readonly id?: unknown }).id : undefined;
    return typeof id === 'number' || typeof id === 'string' ? id : String(item);
}
