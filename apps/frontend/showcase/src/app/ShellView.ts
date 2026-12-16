// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { AppComponent, AppHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/shell';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoNavigationComponent } from './navigation/DemoNavigationComponent';
import { ShellViewPresenter } from './ShellViewPresenter';

// #endregion

/**
 * The frame of the showcase: the header, the page navigation and the routed demo page.
 */
@Component({
    selector: 'app-root',
    templateUrl: './ShellView.html',
    styleUrl: './ShellView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [AppComponent, AppHeaderComponent, ButtonComponent, CommandDirective, DemoNavigationComponent, RouterOutlet],
    providers: [provideViewPresenter(ShellViewPresenter)],
})
export class ShellView extends View<ShellViewPresenter> {}
