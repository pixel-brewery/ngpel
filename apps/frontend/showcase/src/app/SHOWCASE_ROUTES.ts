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
        loadComponent: () => import('./activity-log/ActivityLogPageComponent').then((module) => module.ActivityLogPageComponent),
    },
    {
        path: 'collection-list',
        title: 'Collection list',
        data: { navigation: { label: 'Collection list', group: DemoGroup.Collections, icon: 'folder' } },
        loadComponent: () => import('./collection-list/CollectionListPageComponent').then((module) => module.CollectionListPageComponent),
    },
    {
        path: 'filter-bar',
        title: 'Filter bar',
        data: { navigation: { label: 'Filter bar', group: DemoGroup.Collections, icon: 'filter' } },
        loadComponent: () => import('./filter-bar/FilterBarPageComponent').then((module) => module.FilterBarPageComponent),
    },
    {
        path: 'side-navigation',
        title: 'Side navigation',
        data: { navigation: { label: 'Side navigation', group: DemoGroup.Navigation, icon: 'panel-left' } },
        loadComponent: () => import('./side-navigation/SideNavigationPageComponent').then((module) => module.SideNavigationPageComponent),
    },
    {
        path: 'rail',
        title: 'Rail',
        data: { navigation: { label: 'Rail', group: DemoGroup.Navigation, icon: 'panel-right' } },
        loadComponent: () => import('./rail/RailPageComponent').then((module) => module.RailPageComponent),
    },
    {
        path: 'page-path',
        title: 'Page path and toolbar',
        data: { navigation: { label: 'Page path and toolbar', group: DemoGroup.Navigation, icon: 'chevron-right' } },
        loadComponent: () => import('./page-path/PagePathPageComponent').then((module) => module.PagePathPageComponent),
    },
    {
        path: 'content-navigation',
        title: 'Content navigation',
        data: { navigation: { label: 'Content navigation', group: DemoGroup.Navigation, icon: 'list-task' } },
        loadComponent: () => import('./content-navigation/ContentNavigationPageComponent').then((module) => module.ContentNavigationPageComponent),
    },
    {
        path: 'action-strip',
        title: 'Action strip',
        data: { navigation: { label: 'Action strip', group: DemoGroup.Navigation, icon: 'more-horizontal' } },
        loadComponent: () => import('./action-strip/ActionStripPageComponent').then((module) => module.ActionStripPageComponent),
    },
    {
        path: 'placement',
        title: 'Floating and placement',
        data: { navigation: { label: 'Floating and placement', group: DemoGroup.Navigation, icon: 'pin' } },
        loadComponent: () => import('./placement/PlacementPageComponent').then((module) => module.PlacementPageComponent),
    },
    {
        path: 'links',
        title: 'Links',
        data: { navigation: { label: 'Links', group: DemoGroup.Navigation, icon: 'link' } },
        loadComponent: () => import('./links/LinksPageComponent').then((module) => module.LinksPageComponent),
    },
    {
        path: 'color-selector',
        title: 'Color selector',
        data: { navigation: { label: 'Color selector', group: DemoGroup.Inputs, icon: 'color' } },
        loadComponent: () => import('./color-selector/ColorSelectorPageComponent').then((module) => module.ColorSelectorPageComponent),
    },
    {
        path: 'input-assistance',
        title: 'Input assistance',
        data: { navigation: { label: 'Input assistance', group: DemoGroup.Inputs, icon: 'text' } },
        loadComponent: () => import('./input-assistance/InputAssistancePageComponent').then((module) => module.InputAssistancePageComponent),
    },
    {
        path: 'form-errors',
        title: 'Form errors',
        data: { navigation: { label: 'Form errors', group: DemoGroup.Inputs, icon: 'warning' } },
        loadComponent: () => import('./form-errors/FormErrorsPageComponent').then((module) => module.FormErrorsPageComponent),
    },
    {
        path: 'multiline',
        title: 'Multi-line fields and matched widths',
        data: { navigation: { label: 'Multi-line fields', group: DemoGroup.Inputs, icon: 'edit' } },
        loadComponent: () => import('./multiline/MultilinePageComponent').then((module) => module.MultilinePageComponent),
    },
    {
        path: 'pickers',
        title: 'Pickers',
        data: { navigation: { label: 'Pickers', group: DemoGroup.Inputs, icon: 'list-bullet' } },
        loadComponent: () => import('./pickers/PickersPageComponent').then((module) => module.PickersPageComponent),
    },
    {
        path: 'saved-filters',
        title: 'Saved filters',
        data: { navigation: { label: 'Saved filters', group: DemoGroup.Inputs, icon: 'save' } },
        providers: [provideDrawers(), provideDialogs(), provideToasts(), provideForms()],
        loadComponent: () => import('./saved-filters/SavedFiltersPageComponent').then((module) => module.SavedFiltersPageComponent),
    },
    {
        path: 'markdown',
        title: 'Markdown',
        data: { navigation: { label: 'Markdown', group: DemoGroup.Media, icon: 'text' } },
        loadComponent: () => import('./markdown/MarkdownPageComponent').then((module) => module.MarkdownPageComponent),
    },
    {
        path: 'image-preview',
        title: 'Image preview',
        data: { navigation: { label: 'Image preview', group: DemoGroup.Media, icon: 'image' } },
        loadComponent: () => import('./image-preview/ImagePreviewPageComponent').then((module) => module.ImagePreviewPageComponent),
    },
    {
        path: 'surfaces',
        title: 'Surfaces and values',
        data: { navigation: { label: 'Surfaces and values', group: DemoGroup.Media, icon: 'file-document' } },
        loadComponent: () => import('./surfaces/SurfacesPageComponent').then((module) => module.SurfacesPageComponent),
    },
    {
        path: 'file-preview',
        title: 'File preview',
        data: { navigation: { label: 'File preview', group: DemoGroup.Media, icon: 'attach' } },
        loadComponent: () => import('./file-preview/FilePreviewPageComponent').then((module) => module.FilePreviewPageComponent),
    },
    {
        path: 'virtual-scroll',
        title: 'Dynamic size virtual scroll',
        data: { navigation: { label: 'Virtual scroll', group: DemoGroup.Media, icon: 'list-bullet' } },
        loadComponent: () => import('./virtual-scroll/VirtualScrollPageComponent').then((module) => module.VirtualScrollPageComponent),
    },
    {
        path: 'map',
        title: 'Map',
        data: { navigation: { label: 'Map', group: DemoGroup.Media, icon: 'location' } },
        loadComponent: () => import('./map/MapPageComponent').then((module) => module.MapPageComponent),
    },
    {
        path: 'ai-beam',
        title: 'AI beam',
        data: { navigation: { label: 'AI beam', group: DemoGroup.Ai, icon: 'sparkles' } },
        loadComponent: () => import('./ai-beam/AiBeamPageComponent').then((module) => module.AiBeamPageComponent),
    },
    {
        path: 'ai-rail',
        title: 'AI rail',
        data: { navigation: { label: 'AI rail', group: DemoGroup.Ai, icon: 'sparkle' } },
        providers: [provideAudioRecorder(withLocalTranscriber({ language: 'en-US' })), provideAudioInputDevices()],
        loadComponent: () => import('./ai-rail/AiRailPageComponent').then((module) => module.AiRailPageComponent),
    },
    {
        path: 'audio-indicators',
        title: 'Audio indicators',
        data: { navigation: { label: 'Audio indicators', group: DemoGroup.Ai, icon: 'volume' } },
        loadComponent: () => import('./audio-indicators/AudioIndicatorsPageComponent').then((module) => module.AudioIndicatorsPageComponent),
    },
    {
        path: 'voice-session',
        title: 'Voice session',
        data: { navigation: { label: 'Voice session', group: DemoGroup.Ai, icon: 'microphone' } },
        providers: [provideAudioRecorder(withLocalTranscriber({ language: 'en-US' })), provideAudioInputDevices()],
        loadComponent: () => import('./voice-session/VoiceSessionPageComponent').then((module) => module.VoiceSessionPageComponent),
    },
    {
        path: 'immersive-session',
        title: 'Immersive session',
        data: { navigation: { label: 'Immersive session', group: DemoGroup.Ai, icon: 'video' } },
        loadComponent: () => import('./immersive-session/ImmersiveSessionPageComponent').then((module) => module.ImmersiveSessionPageComponent),
    },
    {
        path: 'menus-and-events',
        title: 'Menus and events',
        data: { navigation: { label: 'Menus and events', group: DemoGroup.Behavior, icon: 'more' } },
        loadComponent: () => import('./menus-and-events/MenusAndEventsPageComponent').then((module) => module.MenusAndEventsPageComponent),
    },
    {
        path: 'gliding-indicator',
        title: 'Gliding indicator',
        data: { navigation: { label: 'Gliding indicator', group: DemoGroup.Behavior, icon: 'arrow-right' } },
        loadComponent: () => import('./gliding-indicator/GlidingIndicatorPageComponent').then((module) => module.GlidingIndicatorPageComponent),
    },
    {
        path: 'pointer-and-scroll',
        title: 'Pointer and scroll',
        data: { navigation: { label: 'Pointer and scroll', group: DemoGroup.Behavior, icon: 'eye' } },
        loadComponent: () => import('./pointer-and-scroll/PointerAndScrollPageComponent').then((module) => module.PointerAndScrollPageComponent),
    },
    {
        path: 'commands',
        title: 'Commands',
        data: { navigation: { label: 'Commands', group: DemoGroup.Behavior, icon: 'play' } },
        loadComponent: () => import('./commands/CommandsPageComponent').then((module) => module.CommandsPageComponent),
    },
    {
        path: 'pipes',
        title: 'Pipes',
        data: { navigation: { label: 'Pipes', group: DemoGroup.Formatting, icon: 'text' } },
        loadComponent: () => import('./pipes/PipesPageComponent').then((module) => module.PipesPageComponent),
    },
    { path: '**', redirectTo: 'activity-log' },
];
