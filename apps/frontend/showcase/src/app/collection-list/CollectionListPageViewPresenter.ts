// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import type { ICollectionListMenu, ICollectionListMenuSelection } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IProjectItem } from './IProjectItem';
import { PROJECT_ITEMS } from './PROJECT_ITEMS';

// #endregion

const SORT_MENU = 'sort';
const VIEW_MENU = 'view';
const SORT_BY_UPDATE = 'updated';
const SORT_BY_NAME = 'name';
const SHOW_ARCHIVED = 'archived';

/**
 * The state of the collection list page: the options of the first list, the activated project and the header menus
 * of the second list.
 */
@Injectable()
export class CollectionListPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _sortBy = signal<string>(SORT_BY_UPDATE);
    private readonly _showArchived = signal(false);
    private readonly _lastSelection = signal<ICollectionListMenuSelection | undefined>(undefined);
    private readonly _managedRows = signal(true);
    private readonly _compact = signal(false);
    private readonly _showLoading = signal(false);
    private readonly _empty = signal(false);
    private readonly _activated = signal<IProjectItem | undefined>(undefined);
    private readonly _stateItems = computed(() => (this._empty() ? [] : PROJECT_ITEMS));
    private readonly _activation = computed(() => {
        const project = this._activated();
        return project ? `itemActivated reported "${project.name}".` : 'Click a managed row to activate it.';
    });
    private readonly _menuItems = computed(() => {
        const items = PROJECT_ITEMS.filter((project) => this._showArchived() || project.status !== 'Archived');
        return this._sortBy() === SORT_BY_NAME ? [...items].sort((left, right) => left.name.localeCompare(right.name)) : items;
    });
    private readonly _menus = computed<ReadonlyArray<ICollectionListMenu>>(() => [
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
    private readonly _menuSelection = computed(() => {
        const selection = this._lastSelection();
        return selection ? `menuOptionActivated reported option "${selection.optionId}" of menu "${selection.menuId}".` : 'Open a menu and choose an option.';
    });
    private readonly _setManagedRowsCommand = command<boolean>((value) => this._managedRows.set(value));
    private readonly _setCompactCommand = command<boolean>((value) => this._compact.set(value));
    private readonly _setShowLoadingCommand = command<boolean>((value) => this._showLoading.set(value));
    private readonly _setEmptyCommand = command<boolean>((value) => this._empty.set(value));
    private readonly _activateCommand = command<IProjectItem>((project) => this._activated.set(project));
    private readonly _applyMenuOptionCommand = command<ICollectionListMenuSelection>((selection) => this.onExecuteApplyMenuOptionCommand(selection));

    // #endregion

    // #region Properties

    /**
     * Whether the list of the first section renders and activates the rows itself.
     */
    public get managedRows(): Signal<boolean> {
        return this._managedRows.asReadonly();
    }

    /**
     * Whether the list of the first section uses its compact presentation.
     */
    public get compact(): Signal<boolean> {
        return this._compact.asReadonly();
    }

    /**
     * Whether the list of the first section shows its loading placeholders.
     */
    public get showLoading(): Signal<boolean> {
        return this._showLoading.asReadonly();
    }

    /**
     * Whether the collection of the first section is empty.
     */
    public get empty(): Signal<boolean> {
        return this._empty.asReadonly();
    }

    /**
     * The items of the first section.
     */
    public get stateItems(): Signal<ReadonlyArray<IProjectItem>> {
        return this._stateItems;
    }

    /**
     * Describes the project activated last.
     */
    public get activation(): Signal<string> {
        return this._activation;
    }

    /**
     * The items of the second section, sorted and filtered as its menus choose.
     */
    public get menuItems(): Signal<ReadonlyArray<IProjectItem>> {
        return this._menuItems;
    }

    /**
     * The header menus of the second section with their checked options.
     */
    public get menus(): Signal<ReadonlyArray<ICollectionListMenu>> {
        return this._menus;
    }

    /**
     * Describes the menu option activated last.
     */
    public get menuSelection(): Signal<string> {
        return this._menuSelection;
    }

    /**
     * Sets whether the first list renders and activates the rows itself.
     */
    public get setManagedRowsCommand(): Command<boolean> {
        return this._setManagedRowsCommand;
    }

    /**
     * Sets whether the first list uses its compact presentation.
     */
    public get setCompactCommand(): Command<boolean> {
        return this._setCompactCommand;
    }

    /**
     * Sets whether the first list shows its loading placeholders.
     */
    public get setShowLoadingCommand(): Command<boolean> {
        return this._setShowLoadingCommand;
    }

    /**
     * Sets whether the collection of the first section is empty.
     */
    public get setEmptyCommand(): Command<boolean> {
        return this._setEmptyCommand;
    }

    /**
     * Keeps the project the first list activated.
     */
    public get activateCommand(): Command<IProjectItem> {
        return this._activateCommand;
    }

    /**
     * Applies an activated header menu option of the second list.
     */
    public get applyMenuOptionCommand(): Command<ICollectionListMenuSelection> {
        return this._applyMenuOptionCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteApplyMenuOptionCommand(selection: ICollectionListMenuSelection): void {
        this._lastSelection.set(selection);
        if (selection.menuId === SORT_MENU) {
            this._sortBy.set(selection.optionId);
        } else if (selection.optionId === SHOW_ARCHIVED) {
            this._showArchived.update((shown) => !shown);
        }
    }

    // #endregion
}
