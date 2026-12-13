import { ThemeObserverServiceLocator } from '@pixel-brewery/mosaik-themes';

// The custom elements select their stylesheet when their modules evaluate, so the theme is applied first.
ThemeObserverServiceLocator.current.applyTheme('joy', 'system');
