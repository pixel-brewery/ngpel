// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { AppComponent, AppHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/shell';
import { THEME_MODE, ThemeService } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import type { IPropertyChangedEventDetail } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { DemoNavigationComponent } from './navigation/DemoNavigationComponent';
import { DEMO_SHELL } from './shell/DEMO_SHELL';

// #endregion

/**
 * The frame of the showcase: the header, the page navigation and the routed demo page.
 */
@Component({
    selector: 'app-root',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [AppComponent, AppHeaderComponent, ButtonComponent, DemoNavigationComponent, RouterOutlet],
    styles: ':host { display: block; height: 100%; }',
    template: `
        <mosaik-app class="h-full" [hasNav]="true" [isNavOpen]="shell.navigation.isOpen()" (changed)="onAppChanged($event)">
            <mosaik-app-header slot="header" [isToggled]="shell.navigation.isOpen()">
                <span slot="brand" class="typography-subtitle2">ngpel showcase</span>
                <div slot="actions" class="flex items-center gap-2">
                    <mosaik-button
                        appearance="plain"
                        [icon]="isDark() ? 'sun' : 'moon'"
                        [attr.aria-label]="isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
                        (click)="toggleMode()"
                    />
                </div>
            </mosaik-app-header>
            <app-demo-navigation slot="nav" />
            <main slot="content" class="min-w-0">
                <router-outlet />
            </main>
        </mosaik-app>
    `,
})
export class ShellComponent {
    // #region Fields

    private readonly _themeService: ThemeService = inject(ThemeService);
    private readonly _mode = signal(inject(THEME_MODE)());

    // #endregion

    // #region Properties

    /**
     * The panel state of the showcase.
     */
    protected readonly shell = inject(DEMO_SHELL);

    /**
     * Whether the dark color mode is active.
     */
    protected readonly isDark = computed(() => this._mode() === 'dark');

    // #endregion

    // #region Methods

    /**
     * The app's own toggle and a click beside the open navigation change the app; the shell follows it.
     */
    protected onAppChanged({ propertyName, newValue }: IPropertyChangedEventDetail): void {
        if (propertyName === 'is-nav-open') {
            this.shell.navigation.setOpen(newValue !== null);
        }
    }

    /**
     * Switches between the light and the dark color mode.
     */
    protected toggleMode(): void {
        const mode = this.isDark() ? 'light' : 'dark';
        this._mode.set(mode);
        this._themeService.applyTheme(mode);
    }

    // #endregion
}
