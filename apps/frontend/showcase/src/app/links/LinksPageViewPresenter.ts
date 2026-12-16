// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { filter, map } from 'rxjs';
import { LinksCommandLog } from './LinksCommandLog';

// #endregion

const MENU_ITEMS: ReadonlyArray<INavItem> = [
    { key: 'this-page', label: 'This page', icon: 'home', handle: 'route:/links' },
    { key: 'this-page-query', label: 'This page with ?section=tabs', icon: 'filter', handle: 'route:/links?section=tabs' },
    { key: 'activity-log', label: 'Activity log', icon: 'clock', handle: 'route:/activity-log' },
    { key: 'print', label: 'Print (command)', icon: 'file-document', handle: 'cmd:document.print' },
    { key: 'share', label: 'Share (command)', icon: 'share', handle: 'cmd:document.share' },
    { key: 'docs', label: 'Angular routing guide (external)', icon: 'link', handle: 'ext:https://angular.dev/guide/routing' },
];

const TAB_ITEMS: ReadonlyArray<INavItem> = [
    { key: 'tab-overview', label: 'Overview', icon: 'home', handle: 'route:/links' },
    { key: 'tab-section', label: 'Tabs section', icon: 'list-bullet', handle: 'route:/links?section=tabs' },
    { key: 'tab-refresh', label: 'Refresh', icon: 'redo', handle: 'cmd:tabs.refresh' },
];

const PIPES_ITEM: INavItem = { key: 'pipes', label: 'Pipes page', icon: 'text', handle: 'route:/pipes' };

/**
 * The state of the links page: the navigation entries, the strict comparison, the current URL and the handles the
 * page's own handlers executed.
 */
@Injectable()
export class LinksPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _router = inject(Router);
    private readonly _log = inject(LinksCommandLog);
    private readonly _strict = signal(false);
    private readonly _url = toSignal(
        this._router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects),
        ),
        { initialValue: this._router.url },
    );
    private readonly _commandReport = computed(() => {
        const handle = this._log.last();
        return handle === null ? 'No cmd: or ext: handle has been executed yet.' : `The page's handler executed ${handle}.`;
    });
    private readonly _setStrictCommand = command<boolean>((value) => this._strict.set(value));
    private readonly _setOpenExternalCommand = command<boolean>((value) => this._log.openExternal.set(value));

    // #endregion

    // #region Properties

    /**
     * The entries of the menu, one of every kind.
     */
    public get menuItems(): ReadonlyArray<INavItem> {
        return MENU_ITEMS;
    }

    /**
     * The entries of the tab strip.
     */
    public get tabItems(): ReadonlyArray<INavItem> {
        return TAB_ITEMS;
    }

    /**
     * The entry of the outlined button.
     */
    public get pipesItem(): INavItem {
        return PIPES_ITEM;
    }

    /**
     * Whether route entries compare path and query parameters exactly.
     */
    public get strict(): Signal<boolean> {
        return this._strict.asReadonly();
    }

    /**
     * Whether an `ext:` handle opens its address in a new tab besides being recorded.
     */
    public get openExternal(): Signal<boolean> {
        return this._log.openExternal.asReadonly();
    }

    /**
     * The current router URL.
     */
    public get url(): Signal<string> {
        return this._url;
    }

    /**
     * Describes the last handle the page's handlers executed.
     */
    public get commandReport(): Signal<string> {
        return this._commandReport;
    }

    /**
     * Switches the strict comparison of route entries on or off.
     */
    public get setStrictCommand(): Command<boolean> {
        return this._setStrictCommand;
    }

    /**
     * Allows or prevents `ext:` handles from opening their address.
     */
    public get setOpenExternalCommand(): Command<boolean> {
        return this._setOpenExternalCommand;
    }

    // #endregion
}
