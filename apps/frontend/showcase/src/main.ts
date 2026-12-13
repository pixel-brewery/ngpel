import './configureMosaik';

import { provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideAnimate } from '@pixel-brewery/mosaik-elements-angular/cdk/animations';
import { provideNavigation } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { provideTheme } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import { ReiconAliases } from '@pixel-brewery/mosaik-elements-foundation/icons/reicon';
import { IconRegistry } from '@pixel-brewery/mosaik-icons';
import { JoyTheme } from '@pixel-brewery/mosaik-themes';
import { provideUserPreferences, withLocalStorage } from '@pixel-brewery/ngpel-core/storage';
import { ShellComponent } from './app/ShellComponent';
import { SHOWCASE_ROUTES } from './app/SHOWCASE_ROUTES';

// cspell:words reicon
IconRegistry.instance.registerSet('reicon', ReiconAliases);
IconRegistry.instance.setDefaultSet('reicon');

bootstrapApplication(ShellComponent, {
    providers: [
        provideZonelessChangeDetection(),
        provideRouter(SHOWCASE_ROUTES, withComponentInputBinding()),
        provideNavigation(),
        provideAnimate(),
        provideTheme({ theme: JoyTheme.JOY_THEME, mode: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' }),
        provideUserPreferences(withLocalStorage()),
    ],
}).catch((error: unknown) => console.error(error));
