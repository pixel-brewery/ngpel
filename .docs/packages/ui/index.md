---
title: '@pixel-brewery/ngpel-ui'
description: 'The presentation layer: every component, directive and pipe the products share — voice and media tools, the collection view and the guided tour — plus a safe markdown pipeline. Mosaik and CodeMirror are optional peers.'
package: '@pixel-brewery/ngpel-ui'
category: 'UI'
order: 10
---

# @pixel-brewery/ngpel-ui

The presentation layer: every component, directive and pipe the products share — the voice and media tools, the collection view and the guided tour — plus a safe markdown pipeline.

## Entry points

| Entry point                           | Public symbols | Peer dependencies                                                                                                                                                                                                                             |
| ------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@pixel-brewery/ngpel-ui`             | 233            | `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/cdk`, `@angular/platform-browser`, `@pixel-brewery/mosaik-elements`, `@pixel-brewery/mosaik-elements-angular`, `@pixel-brewery/mosaik-elements-foundation` |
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

- `ngpVoiceRecorder` dictates through the audio services of `ngpel-core`: add `provideAudioRecorder(...)` with a transcriber, and `provideAudioInputDevices()`.
- `ngpExpandableMultiline` translates its action labels when Mosaik's `TranslateService` is provided and shows English labels otherwise.

## Standard-only filtering

Bind `FilterBarComponent` with `[advancedModeEnabled]="false"` when a consumer supports only standard key/value filters. The default is `true`, preserving the Standard/Advanced mode selector. Standard-only bars keep the shared card, header, fields and footer, hide the mode selector and reject attempts to activate Advanced mode. Advanced values supplied through `value` or the active-filter preference reset the bar to empty Standard fields without emitting `filterChange`; they are not converted into a partial standard query. A later standard field edit or explicit reset emits normal standard values. Restricting a currently advanced bar also changes its displayed mode silently. Applications remain responsible for validating the filter shapes accepted by their query and saved-filter adapters.

## Migrating from ngpel-mvp commands

`@pixel-brewery/ngpel-mvp` has been removed; import presenters and commands from `@pixel-brewery/presenter-angular`. ngpel-ui does not depend on either. Its components take inputs and emit outputs, and its controllers expose methods; bind your presenter's commands in the view.

- `ngp-picker-create-action`: replace `[createCommand]="presenter.create"` with `[disabled]="!presenter.create.canExecute()" (create)="presenter.create.execute()"`.
- `createFilterController(config)` returns the `IFilterController` itself instead of a `usePresenterController` factory; create it in an injection context. `toggleFilterCommand`, `closeFilterCommand`, `applyFilterCommand`, `saveFilterCommand`, `applySavedFilterCommand` and `deleteSavedFilterCommand` are now the methods `toggleFilter()`, `closeFilter()`, `applyFilter(values)`, `saveFilter(request)`, `applySavedFilter(id)` and `deleteSavedFilter(id)`. The controller no longer has a `host`.
- `IActivityLogController`: `reloadCommand.execute()` and `loadMoreCommand.execute()` are now `reload()` and `loadMore()`.
- `ngp-page-toolbar` is removed: `mosaik-toolbar` moves its actions into a menu itself. Replace `<ngp-page-toolbar ariaLabel="…">` with `<mosaik-toolbar overflowMode="menu" appearance="plain" fit="width" aria-label="…">`. `compact` is now `isCompact`, `compactPrimaryLabel` is `compactLabel`, `moreActionsIconName` is `overflowIcon`, `moreActionsAppearance` is `overflowAppearance`, `moreActionsIconOnly` is the default and `showOverflowLabel` its opposite, `moreActionsLabel` is `overflowLabel` of `provideToolbarIntl`, `providePageToolbarDefaults` is `provideToolbarComponent`, and `data-ngp-toolbar-keep` is `data-toolbar-keep`. The toolbar measures its room instead of following a breakpoint; bind `isCompact` to a breakpoint to keep the compact layout there.
- The page path has moved to `@pixel-brewery/mosaik-elements-angular/cdk/breadcrumb`. Replace `<ngp-page-path [levels]="…" />` with `<ng-container [mosaikBreadcrumbTrail]="…" />` (`BreadcrumbTrailDirective`) and `ngp-page-path-outlet` with `mosaik-breadcrumb-outlet` (`BreadcrumbOutletComponent`); the inputs of the outlet keep their names. `PagePathRegistry` is `BreadcrumbRegistry` and `IPagePathLevel` is `IBreadcrumbLevel`. Without `ariaLabel` the navigation is named "Breadcrumb"; translate it with `provideBreadcrumbIntl`.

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
- Condition Group reports `(removeGroupRequested)` for removal.
- `ngp-ai-beam`, `ngp-action-strip`, `ngp-picker-create-action`, the dynamic-size virtual scroll directives, `resolveDynamicFormLayoutClasses` and the `Chunk`, `HashBrush*`, `FilePreview`, `Boolean`, `Lookup` and `Signal` pipes have left ngpel. Use Mosaik's beam, actionbar and popup, and the virtualization of `cdk/rendering`; keep a pipe or layout helper in the application that needs it.
- The AI rail (`ngp-ai-rail`, `ngp-ai-rail-choice`, `ngp-ai-rail-action`, `provideAiRailComponentIntl`, `mapAiRailPromptSubmittedEvent` and their types) and `ngpAi` have left ngpel: the product that marks and presents AI content owns them. Compose dictation from `ngpVoiceRecorder`.
- The drawer rail (`ngp-rail`, `ngp-rail-actions`, `ngp-rail-action`, `ngpRailContent`, `RAIL_HOST`, `IRailHost`, `provideRailComponentIntl` and `RailDrawerController`) has left ngpel: the product that lays out its drawers owns their rail.
- `ngp-paper-surface` and `providePaperSurfaceComponentIntl` have left ngpel: the product that presents documents owns its paper.
- `@pixel-brewery/ngpel-core/update`, the signal cache registrar, `BusyScope`, `BusyScopeService` and `matchResult` have left ngpel-core. An application that needs an update flow, a signal cache or a busy scope keeps its own; `LoadingRef` from Presenter covers busy states.

## API reference

The generated reference lives under [api/](./api/) and is rebuilt with `yarn nx run ui:docs`.
