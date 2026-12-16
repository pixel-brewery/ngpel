// #region Imports

import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_HANDLE_HANDLER, NavigationHandleDispatcher, NavigationManager, type INavHandleHandler } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { TabStripComponent, TabStripItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/tab-strip';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { NavDirective, PseudoLinkDirective } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { LinksCommandLog } from './LinksCommandLog';
import { LinksPageViewPresenter } from './LinksPageViewPresenter';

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
    templateUrl: './LinksPageView.html',
    styleUrl: './LinksPageView.scss',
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
        provideViewPresenter(LinksPageViewPresenter),
    ],
})
export class LinksPageView extends View<LinksPageViewPresenter> {}
