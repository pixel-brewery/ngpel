// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { THEME_MODE, ThemeService } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import type { IPropertyChangedEventDetail } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { DEMO_SHELL } from './shell/DEMO_SHELL';

// #endregion

/**
 * The state of the showcase frame: whether the page navigation is open and which color mode is active.
 */
@Injectable()
export class ShellViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _themeService: ThemeService = inject(ThemeService);
    private readonly _shell = inject(DEMO_SHELL);
    private readonly _mode = signal(inject(THEME_MODE)());
    private readonly _isDark = computed(() => this._mode() === 'dark');
    private readonly _toggleModeCommand = command<void>(() => this.onExecuteToggleModeCommand());
    private readonly _changeAppCommand = command<IPropertyChangedEventDetail>((detail) => this.onExecuteChangeAppCommand(detail));

    // #endregion

    // #region Properties

    /**
     * Whether the page navigation is open.
     */
    public get isNavigationOpen(): Signal<boolean> {
        return this._shell.navigation.isOpen;
    }

    /**
     * Whether the dark color mode is active.
     */
    public get isDark(): Signal<boolean> {
        return this._isDark;
    }

    /**
     * Switches between the light and the dark color mode.
     */
    public get toggleModeCommand(): Command<void> {
        return this._toggleModeCommand;
    }

    /**
     * Follows a property change of the app: its own toggle and a click beside the open navigation open or close it.
     */
    public get changeAppCommand(): Command<IPropertyChangedEventDetail> {
        return this._changeAppCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteToggleModeCommand(): void {
        const mode = this._isDark() ? 'light' : 'dark';
        this._mode.set(mode);
        this._themeService.applyTheme(mode);
    }

    private onExecuteChangeAppCommand({ propertyName, newValue }: IPropertyChangedEventDetail): void {
        if (propertyName === 'is-nav-open') {
            this._shell.navigation.setOpen(newValue !== null);
        }
    }

    // #endregion
}
