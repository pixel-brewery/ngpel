// #region Imports

import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { TabStripComponent, TabStripItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/tab-strip';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    NAV_HANDLE_HANDLER,
    NavigationHandleDispatcher,
    NavigationManager,
    type INavHandleHandler,
    type INavItem,
} from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { NavDirective, PseudoLinkDirective } from '@pixel-brewery/ngpel-ui';
import { filter, map } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { LinksCommandLog } from './LinksCommandLog';

// #endregion

/**
 * Links that keep the semantics of the platform, one section per building block:
 *
 * - `ngpPseudoLink` on anchors that wrap composed content, beside a plain anchor for comparison;
 * - `ngpNav` on menu items, tab strip items and buttons, with `route:`, `cmd:` and `ext:` handles, the active state of
 *   route handles and the strict comparison.
 */
@Component({
    selector: 'app-links-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        MenuComponent,
        MenuItemComponent,
        NavDirective,
        PseudoLinkDirective,
        RouterLink,
        TabStripComponent,
        TabStripItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [
        LinksCommandLog,
        NavigationHandleDispatcher,
        NavigationManager,
        {
            provide: NAV_HANDLE_HANDLER,
            multi: true,
            useFactory: (): INavHandleHandler => {
                const log = inject(LinksCommandLog);
                return { scheme: 'cmd', execute: (handle) => log.record(handle.raw) };
            },
        },
        {
            provide: NAV_HANDLE_HANDLER,
            multi: true,
            useFactory: (): INavHandleHandler => {
                const log = inject(LinksCommandLog);
                const view = inject(DOCUMENT).defaultView;
                return {
                    scheme: 'ext',
                    execute: (handle) => {
                        log.record(handle.raw);
                        if (log.openExternal()) {
                            view?.open(handle.path.startsWith('http') ? handle.path : `https://${handle.path}`, '_blank', 'noopener,noreferrer');
                        }
                    },
                };
            },
        },
    ],
    template: `
        <app-demo-page
            heading="Links"
            description="Directives for links: ngpPseudoLink removes the link styling from an anchor that wraps composed content, ngpNav turns menu items, tab strip items and buttons into navigation entries driven by a handle."
        >
            <app-demo-section
                heading="1. Pseudo link"
                description="Both cards are real anchors to the activity log: open them with a click, a middle click, the context menu or Enter. Only the first one uses ngpPseudoLink, so the card keeps its own colors and no underline."
            >
                <div class="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
                    <a ngpPseudoLink routerLink="/activity-log" title="Open the activity log">
                        <mosaik-card
                            class="block"
                            header="With ngpPseudoLink"
                            subHeader="Activity log"
                            content="The anchor inherits the text color and drops the underline."
                        />
                    </a>
                    <a routerLink="/activity-log" title="Open the activity log">
                        <mosaik-card class="block" header="Plain anchor" subHeader="Activity log" content="The user agent styles the anchor around the card." />
                    </a>
                    <a ngpPseudoLink href="https://angular.dev/guide/routing" target="_blank" rel="noopener" title="Open the Angular routing guide">
                        <mosaik-card
                            class="block"
                            header="External address"
                            subHeader="angular.dev"
                            content="An href works the same way and opens in a new tab."
                        />
                    </a>
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Navigation handles"
                description="route: entries navigate and are active while their route is; cmd: entries go to the command handler of this page; ext: entries are recorded and open in a new tab only when you allow it. Every entry is a link for assistive technology and reacts to Enter and Space. With strict comparison, This page is active only without query parameters."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Strict comparison"
                    [isChecked]="strict()"
                    (checked)="strict.set(true)"
                    (unchecked)="strict.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Open external links"
                    [isChecked]="log.openExternal()"
                    (checked)="log.openExternal.set(true)"
                    (unchecked)="log.openExternal.set(false)"
                />
                <div class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
                    <mosaik-card class="block min-w-0" header="Menu items">
                        <mosaik-menu label="Navigation handles">
                            @for (item of menuItems; track item.key) {
                                <mosaik-menu-item [ngpNav]="item" [ngpNavStrictActive]="strict()" [label]="item.label" [icon]="item.icon ?? ''" />
                            }
                        </mosaik-menu>
                    </mosaik-card>
                    <div class="flex min-w-0 flex-col gap-6">
                        <mosaik-card class="block min-w-0" header="Tab strip items">
                            <mosaik-tab-strip>
                                @for (item of tabItems; track item.key) {
                                    <mosaik-tab-strip-item [ngpNav]="item" [ngpNavStrictActive]="strict()" [label]="item.label" [icon]="item.icon ?? ''" />
                                }
                            </mosaik-tab-strip>
                        </mosaik-card>
                        <mosaik-card class="block min-w-0" header="Buttons">
                            <div class="flex min-w-0 flex-wrap items-center gap-3">
                                <mosaik-button [ngpNav]="pipesItem" [label]="pipesItem.label" icon="text" appearance="outline" />
                                <mosaik-button [ngpNav]="null" ngpNavHandle="cmd:document.save" label="Save (raw handle)" icon="save" />
                                <mosaik-button
                                    [ngpNav]="null"
                                    ngpNavHandle="ext:https://angular.dev"
                                    label="angular.dev (raw handle)"
                                    icon="link"
                                    appearance="plain"
                                />
                            </div>
                        </mosaik-card>
                    </div>
                </div>
                <mosaik-text [text]="'Current URL: ' + url()" [wrap]="true" />
                <mosaik-text [text]="commandReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class LinksPageComponent {
    // #region Fields

    private readonly _router = inject(Router);

    // #endregion

    // #region Properties

    /**
     * The handles the page executed, and whether external links open.
     */
    protected readonly log = inject(LinksCommandLog);

    /**
     * Whether route entries compare path and query parameters exactly.
     */
    protected readonly strict = signal(false);

    /**
     * The entries of the menu, one of every kind.
     */
    protected readonly menuItems: ReadonlyArray<INavItem> = [
        { key: 'this-page', label: 'This page', icon: 'home', handle: 'route:/links' },
        { key: 'this-page-query', label: 'This page with ?section=tabs', icon: 'filter', handle: 'route:/links?section=tabs' },
        { key: 'activity-log', label: 'Activity log', icon: 'clock', handle: 'route:/activity-log' },
        { key: 'print', label: 'Print (command)', icon: 'file-document', handle: 'cmd:document.print' },
        { key: 'share', label: 'Share (command)', icon: 'share', handle: 'cmd:document.share' },
        { key: 'docs', label: 'Angular routing guide (external)', icon: 'link', handle: 'ext:https://angular.dev/guide/routing' },
    ];

    /**
     * The entries of the tab strip.
     */
    protected readonly tabItems: ReadonlyArray<INavItem> = [
        { key: 'tab-overview', label: 'Overview', icon: 'home', handle: 'route:/links' },
        { key: 'tab-section', label: 'Tabs section', icon: 'list-bullet', handle: 'route:/links?section=tabs' },
        { key: 'tab-refresh', label: 'Refresh', icon: 'redo', handle: 'cmd:tabs.refresh' },
    ];

    /**
     * The entry of the outlined button.
     */
    protected readonly pipesItem: INavItem = { key: 'pipes', label: 'Pipes page', icon: 'text', handle: 'route:/pipes' };

    /**
     * The current router URL.
     */
    protected readonly url = toSignal(
        this._router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects),
        ),
        { initialValue: this._router.url },
    );

    /**
     * Describes the last handle the page's handlers executed.
     */
    protected readonly commandReport = computed(() => {
        const handle = this.log.last();
        return handle === null ? 'No cmd: or ext: handle has been executed yet.' : `The page's handler executed ${handle}.`;
    });

    // #endregion
}
