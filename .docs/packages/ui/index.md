---
title: '@pixel-brewery/ngpel-ui'
description: 'The presentation layer: every component, directive and pipe the products share — AI surfaces, media tools, the collection view and the guided tour — plus a safe markdown pipeline. Mosaik and CodeMirror are optional peers.'
package: '@pixel-brewery/ngpel-ui'
category: 'UI'
order: 10
---

# @pixel-brewery/ngpel-ui

The presentation layer: every component, directive and pipe the products share — the AI surfaces, the media tools, the collection view and the guided tour — plus a safe markdown pipeline.

## Entry points

| Entry point                           | Public symbols | Peer dependencies                                                                                                                                                                                                                             |
| ------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@pixel-brewery/ngpel-ui`             | 264            | `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/cdk`, `@angular/platform-browser`, `@pixel-brewery/mosaik-elements`, `@pixel-brewery/mosaik-elements-angular`, `@pixel-brewery/mosaik-elements-foundation` |
| `@pixel-brewery/ngpel-ui/markdown`    | 9              | `marked`, `@pixel-brewery/markdowner-core`                                                                                                                                                                                                    |
| `@pixel-brewery/ngpel-ui/google-maps` | 8              | `@angular/core`, `@angular/common`, `@angular/google-maps`, `@googlemaps/markerclusterer`, `@pixel-brewery/mosaik-elements-angular`, `rxjs`                                                                                                   |

Every entry point is tree-shakable on its own: importing one never pulls the code of another.

## Quick start

```typescript
import { Component } from '@angular/core';
import { BytesPipe, InitialsPipe, PseudoLinkDirective } from '@pixel-brewery/ngpel-ui';

@Component({
    selector: 'app-file-row',
    imports: [BytesPipe, InitialsPipe, PseudoLinkDirective],
    template: `
        <span>{{ file.owner | ngpInitials }}</span>
        <span [ngpPseudoLink]="file.url">{{ file.name }}</span>
        <span>{{ file.size | ngpBytes }}</span>
    `,
})
export class FileRowComponent {}
```

## What stays in the application

Theme tokens, translation catalogues, product-specific layouts and domain views stay in the application. For Mosaik controls, use Mosaik Angular and Foundation 0.1.255 or later and import the providers from their Angular component entry points, for example `provideCalendarIntl` from `@pixel-brewery/mosaik-elements-angular/components/calendar`. Import Signal Forms validators and status classes from `@pixel-brewery/mosaik-elements-angular`. Import the providers for ngPEL components from ngPEL. Mosaik and CodeMirror are optional peers: install them only for the components that render through them.

## Application providers

Some building blocks rely on services the application registers once:

- `ngp-rail-actions` animates through Mosaik's `mosaikAnimate`: add `provideAnimate()` from `@pixel-brewery/mosaik-elements-angular/cdk/animations`.
- `ngp-ai-rail` and `ngpVoiceRecorder` dictate through the audio services of `ngpel-core`: add `provideAudioRecorder(...)` with a transcriber, and `provideAudioInputDevices()`.
- `ngpExpandableMultiline` translates its action labels when Mosaik's `TranslateService` is provided and shows English labels otherwise.

## Standard-only filtering

Bind `FilterBarComponent` with `[advancedModeEnabled]="false"` when a consumer supports only standard key/value filters. The default is `true`, preserving the Standard/Advanced mode selector. Standard-only bars keep the shared card, header, fields and footer, hide the mode selector and reject attempts to activate Advanced mode. Advanced values supplied through `value` or the active-filter preference reset the bar to empty Standard fields without emitting `filterChange`; they are not converted into a partial standard query. A later standard field edit or explicit reset emits normal standard values. Restricting a currently advanced bar also changes its displayed mode silently. Applications remain responsible for validating the filter shapes accepted by their query and saved-filter adapters.

## Migrating from ngpel-mvp commands

ngpel-mvp has left ngpel. Import views, presenters, behaviors and commands from `@pixel-brewery/presenter-angular`, which keeps their names and behavior; the command binding `[ngpCommand]` becomes `[presenterCommand]`, and its `ngpCommand*` inputs become `presenterCommand*`.

ngpel-ui never depended on the MVP package. Its components take inputs and emit outputs, and its controllers expose methods; bind your presenter's commands in the view.

- `ngp-ai-rail-choice`: replace `[executeCommand]` with `(execute)` and `[configurationExecuteCommand]` with `(configurationExecute)`; both emit the value the command received. Bind `[disabled]` to the command's `canExecute()`. A choice without `disabled` is now enabled even when nothing listens to it.
- `IPagePathLevel`: replace `command` with `navigate: () => command.execute()` and `disabled: !command.canExecute()`.
- `createFilterController(config)` returns the `IFilterController` itself instead of a `usePresenterController` factory; create it in an injection context. `toggleFilterCommand`, `closeFilterCommand`, `applyFilterCommand`, `saveFilterCommand`, `applySavedFilterCommand` and `deleteSavedFilterCommand` are now the methods `toggleFilter()`, `closeFilter()`, `applyFilter(values)`, `saveFilter(request)`, `applySavedFilter(id)` and `deleteSavedFilter(id)`. The controller no longer has a `host`.
- `IActivityLogController`: `reloadCommand.execute()` and `loadMoreCommand.execute()` are now `reload()` and `loadMore()`.
- `ngp-page-toolbar` reads the disabled state of its actions from their reflected `disabled` attribute, so it works with any command directive or plain `[disabled]` binding.

## Migrating from ngpel-router

`@pixel-brewery/ngpel-router` and `@pixel-brewery/ngpel-ui/context-overlay` have moved to Mosaik Angular 0.1.231.

- Import route paths, URL signals, titles, the navigator, the navigation registry and the context overlay service from `@pixel-brewery/mosaik-elements-angular/cdk/routing`.
- Navigation features are `INavigationFeature`; they no longer use `IFeature` of ngpel-core.
- Replace `provideContextDrawerTarget` with `provideContextOverlayTarget` and the surface `inDrawer()` from `/cdk/context-overlay`. `inDialog()` and `inSheet()` open the same target elsewhere.
- Replace `createSideNavigationController` with `createShell` from `/cdk/shell`. Pass the previous storage keys as `storageKeys` so people keep their preferences.
- `presentationRoutes` has no replacement: the route table belongs to the application.

## Migrating to Mosaik controls

- Import the Section, Compound, Dynamic Form, Condition Group and File families from `@pixel-brewery/mosaik-elements-angular`. Use their `mosaik-*` selectors. Import their schema types, constants and file preview functions from `@pixel-brewery/mosaik-elements-foundation`.
- Compose the compound editor with `mosaik-compound-item` children. Use `mosaik-data-compound` for a collection with registered item templates. Use the published shadow parts for styling and automation. Use a vertical `mosaik-divider` in place of `ngp-leading-line`.
- Compose `mosaik-files` with keyed `mosaik-file` children and put each `mosaik-file-source` in the `sources` slot. File actions expose the file key as `$event.key`; selected and rejected source events expose `$event.files`.
- Bind Dynamic Form with `[definition]`, `[value]` and `(valueChanged)`. Read `valid` and `canSubmit` as booleans on the native element. Provide initial answers in the model if the caller needs them before the first edit. Use the field template API when a field needs a custom editor.
- Replace `ngp-activity-text-change` and `diffActivityText` with `mosaik-text-diff`: pass both texts as `beforeText` and `afterText`. Runs of unchanged paragraphs collapse into a disclosure, and its labels come from the element's `intl` instead of the `unchangedLabel`, `beforeLabel` and `afterLabel` inputs.
- The dashboard widget grid has left ngpel: `@pixel-brewery/ngpel-ui/widget` and `WIDGET_TOUR_TARGETS` are gone. The widget registry, grid, layout algebra and codec are owned by the product that uses them.
- `ngp-audit-log` has left ngpel: `AuditLogComponent`, `IAuditLogChange`, `IAuditLogChangeGroup` and the `AuditLog*` label, icon, value and side types are gone. Render each entry of `ngp-activity-log` with your own template through `ngpActivityLogEntry`, and compare long texts with `mosaik-text-diff`.
- The image preview pipe is now named `ngpImagePreviewImage` like every other ngpel pipe: replace `| imagePreviewImage` with `| ngpImagePreviewImage`. The bare attribute `<div ngpImagePreviewGroup>` previews the descendant images.
- ngpel components name their icons with the kebab-case alias vocabulary of `@pixel-brewery/mosaik-icons` (`close`, `chevron-left`, `microphone`, `volume-off`, …). An application that registered camelCase names for them can drop those registrations.
- `ngp-immersive-session-shell` fills its container and adapts to that container's size instead of the viewport. It no longer claims `100dvh` on its own: a full-screen session gives the shell a full-height container, and an embedded one gives it the frame it should fill. A transcript sheet that replaces the rail follows the shell's width (below 60rem in the orb layout).
- `ngp-ai-rail` with an `emptyText` opens the result section with that message when a request ends without a result; without one, it returns to the section the request started from.
- Condition Group reports `(removeGroupRequested)` for removal.
- `ngp-ai-beam`, `ngp-action-strip`, `ngp-picker-create-action`, the dynamic-size virtual scroll directives, `resolveDynamicFormLayoutClasses` and the `Chunk`, `HashBrush*`, `FilePreview`, `Boolean`, `Lookup` and `Signal` pipes have left ngpel. Use Mosaik's beam, actionbar and popup, and the virtualization of `cdk/rendering`; keep a pipe or layout helper in the application that needs it.
- `@pixel-brewery/ngpel-core/update`, the signal cache registrar, `BusyScope`, `BusyScopeService` and `matchResult` have left ngpel-core. An application that needs an update flow, a signal cache or a busy scope keeps its own; `LoadingRef` from Presenter covers busy states.

## API reference

The generated reference lives under [api/](./api/) and is rebuilt with `yarn nx run ui:docs`.
