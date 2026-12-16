// #region Imports

import type { Routes } from '@angular/router';
import { provideForms } from '@pixel-brewery/mosaik-elements-angular/cdk/forms';
import { provideDialogs, provideDrawers, provideToasts } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { provideAudioInputDevices, provideAudioRecorder, withLocalTranscriber } from '@pixel-brewery/ngpel-core/audio';
import { DemoGroup } from './navigation/DemoGroup';

// #endregion

/**
 * The demo pages of the showcase. Each route declares its place in the navigation under `data.navigation`.
 */
export const SHOWCASE_ROUTES: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'activity-log' },
    {
        path: 'activity-log',
        title: 'Activity log',
        data: { navigation: { label: 'Activity log', group: DemoGroup.Collections, icon: 'clock' } },
        loadComponent: () => import('./activity-log/ActivityLogPageView').then((module) => module.ActivityLogPageView),
    },
    {
        path: 'collection-list',
        title: 'Collection list',
        data: { navigation: { label: 'Collection list', group: DemoGroup.Collections, icon: 'folder' } },
        loadComponent: () => import('./collection-list/CollectionListPageView').then((module) => module.CollectionListPageView),
    },
    {
        path: 'filter-bar',
        title: 'Filter bar',
        data: { navigation: { label: 'Filter bar', group: DemoGroup.Collections, icon: 'filter' } },
        loadComponent: () => import('./filter-bar/FilterBarPageView').then((module) => module.FilterBarPageView),
    },
    {
        path: 'side-navigation',
        title: 'Side navigation',
        data: { navigation: { label: 'Side navigation', group: DemoGroup.Navigation, icon: 'panel-left' } },
        loadComponent: () => import('./side-navigation/SideNavigationPageView').then((module) => module.SideNavigationPageView),
    },
    {
        path: 'rail',
        title: 'Rail',
        data: { navigation: { label: 'Rail', group: DemoGroup.Navigation, icon: 'panel-right' } },
        loadComponent: () => import('./rail/RailPageView').then((module) => module.RailPageView),
    },
    {
        path: 'page-path',
        title: 'Page path and toolbar',
        data: { navigation: { label: 'Page path and toolbar', group: DemoGroup.Navigation, icon: 'chevron-right' } },
        loadComponent: () => import('./page-path/PagePathPageView').then((module) => module.PagePathPageView),
    },
    {
        path: 'content-navigation',
        title: 'Content navigation',
        data: { navigation: { label: 'Content navigation', group: DemoGroup.Navigation, icon: 'list-task' } },
        loadComponent: () => import('./content-navigation/ContentNavigationPageView').then((module) => module.ContentNavigationPageView),
    },
    {
        path: 'placement',
        title: 'Floating and placement',
        data: { navigation: { label: 'Floating and placement', group: DemoGroup.Navigation, icon: 'pin' } },
        loadComponent: () => import('./placement/PlacementPageView').then((module) => module.PlacementPageView),
    },
    {
        path: 'links',
        title: 'Links',
        data: { navigation: { label: 'Links', group: DemoGroup.Navigation, icon: 'link' } },
        loadComponent: () => import('./links/LinksPageView').then((module) => module.LinksPageView),
    },
    {
        path: 'color-selector',
        title: 'Color selector',
        data: { navigation: { label: 'Color selector', group: DemoGroup.Inputs, icon: 'color' } },
        loadComponent: () => import('./color-selector/ColorSelectorPageView').then((module) => module.ColorSelectorPageView),
    },
    {
        path: 'input-assistance',
        title: 'Input assistance',
        data: { navigation: { label: 'Input assistance', group: DemoGroup.Inputs, icon: 'text' } },
        loadComponent: () => import('./input-assistance/InputAssistancePageView').then((module) => module.InputAssistancePageView),
    },
    {
        path: 'form-errors',
        title: 'Form errors',
        data: { navigation: { label: 'Form errors', group: DemoGroup.Inputs, icon: 'warning' } },
        loadComponent: () => import('./form-errors/FormErrorsPageView').then((module) => module.FormErrorsPageView),
    },
    {
        path: 'multiline',
        title: 'Multi-line fields and matched widths',
        data: { navigation: { label: 'Multi-line fields', group: DemoGroup.Inputs, icon: 'edit' } },
        loadComponent: () => import('./multiline/MultilinePageView').then((module) => module.MultilinePageView),
    },
    {
        path: 'pickers',
        title: 'Pickers',
        data: { navigation: { label: 'Pickers', group: DemoGroup.Inputs, icon: 'list-bullet' } },
        loadComponent: () => import('./pickers/PickersPageView').then((module) => module.PickersPageView),
    },
    {
        path: 'saved-filters',
        title: 'Saved filters',
        data: { navigation: { label: 'Saved filters', group: DemoGroup.Inputs, icon: 'save' } },
        providers: [provideDrawers(), provideDialogs(), provideToasts(), provideForms()],
        loadComponent: () => import('./saved-filters/SavedFiltersPageView').then((module) => module.SavedFiltersPageView),
    },
    {
        path: 'markdown',
        title: 'Markdown',
        data: { navigation: { label: 'Markdown', group: DemoGroup.Media, icon: 'text' } },
        loadComponent: () => import('./markdown/MarkdownPageView').then((module) => module.MarkdownPageView),
    },
    {
        path: 'image-preview',
        title: 'Image preview',
        data: { navigation: { label: 'Image preview', group: DemoGroup.Media, icon: 'image' } },
        loadComponent: () => import('./image-preview/ImagePreviewPageView').then((module) => module.ImagePreviewPageView),
    },
    {
        path: 'surfaces',
        title: 'Surfaces and values',
        data: { navigation: { label: 'Surfaces and values', group: DemoGroup.Media, icon: 'file-document' } },
        loadComponent: () => import('./surfaces/SurfacesPageView').then((module) => module.SurfacesPageView),
    },
    {
        path: 'map',
        title: 'Map',
        data: { navigation: { label: 'Map', group: DemoGroup.Media, icon: 'location' } },
        loadComponent: () => import('./map/MapPageView').then((module) => module.MapPageView),
    },
    {
        path: 'ai-rail',
        title: 'AI rail',
        data: { navigation: { label: 'AI rail', group: DemoGroup.Ai, icon: 'sparkle' } },
        providers: [provideAudioRecorder(withLocalTranscriber({ language: 'en-US' })), provideAudioInputDevices()],
        loadComponent: () => import('./ai-rail/AiRailPageView').then((module) => module.AiRailPageView),
    },
    {
        path: 'audio-indicators',
        title: 'Audio indicators',
        data: { navigation: { label: 'Audio indicators', group: DemoGroup.Ai, icon: 'volume' } },
        loadComponent: () => import('./audio-indicators/AudioIndicatorsPageView').then((module) => module.AudioIndicatorsPageView),
    },
    {
        path: 'voice-session',
        title: 'Voice session',
        data: { navigation: { label: 'Voice session', group: DemoGroup.Ai, icon: 'microphone' } },
        providers: [provideAudioRecorder(withLocalTranscriber({ language: 'en-US' })), provideAudioInputDevices()],
        loadComponent: () => import('./voice-session/VoiceSessionPageView').then((module) => module.VoiceSessionPageView),
    },
    {
        path: 'immersive-session',
        title: 'Immersive session',
        data: { navigation: { label: 'Immersive session', group: DemoGroup.Ai, icon: 'video' } },
        loadComponent: () => import('./immersive-session/ImmersiveSessionPageView').then((module) => module.ImmersiveSessionPageView),
    },
    {
        path: 'menus-and-events',
        title: 'Menus and events',
        data: { navigation: { label: 'Menus and events', group: DemoGroup.Behavior, icon: 'more' } },
        loadComponent: () => import('./menus-and-events/MenusAndEventsPageView').then((module) => module.MenusAndEventsPageView),
    },
    {
        path: 'gliding-indicator',
        title: 'Gliding indicator',
        data: { navigation: { label: 'Gliding indicator', group: DemoGroup.Behavior, icon: 'arrow-right' } },
        loadComponent: () => import('./gliding-indicator/GlidingIndicatorPageView').then((module) => module.GlidingIndicatorPageView),
    },
    {
        path: 'pointer-and-scroll',
        title: 'Pointer and scroll',
        data: { navigation: { label: 'Pointer and scroll', group: DemoGroup.Behavior, icon: 'eye' } },
        loadComponent: () => import('./pointer-and-scroll/PointerAndScrollPageView').then((module) => module.PointerAndScrollPageView),
    },
    {
        path: 'commands',
        title: 'Commands',
        data: { navigation: { label: 'Commands', group: DemoGroup.Behavior, icon: 'play' } },
        loadComponent: () => import('./commands/CommandsPageView').then((module) => module.CommandsPageView),
    },
    {
        path: 'pipes',
        title: 'Pipes',
        data: { navigation: { label: 'Pipes', group: DemoGroup.Formatting, icon: 'text' } },
        loadComponent: () => import('./pipes/PipesPageView').then((module) => module.PipesPageView),
    },
    { path: '**', redirectTo: 'activity-log' },
];
