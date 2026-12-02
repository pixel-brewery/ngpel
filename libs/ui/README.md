# @pixel-brewery/ngpel-ui

The presentation layer: every component, directive and pipe the products share — the AI surfaces, the media tools, the collection view, the guided tour and the dashboard widget grid — plus a safe markdown pipeline.

## Features

- **AI surfaces** — the AI beam that marks AI-produced content (one shared frame-rate-capped loop for the whole page), the AI rail with its choice, configuration and result sections, the AI presentation directive and the typewriter.
- **Voice and audio** — a live waveform, an activity orb, a signal-quality indicator, the session controls, the immersive session shell with separate preparation and session content and optional idle controls, and the voice-recorder bridge onto the recorder of `ngpel-core`.
- **Collections** — table, flow, gallery and calendar views, persisted table column widths and visibility, managed list rows with loading and contextual actions, numeric and named filters, and a headless export: ngpel owns the columns, formats, selection and outcome, the application owns the user interface.
- **Forms and decisions** — configurable entity and color pickers, asynchronous input suggestions and dynamic radio and multiple-choice fields.
- **Media and files** — an Angular file preview pipe, image crop, markup and preview, and an image editor.
- **Shell and navigation** — a composable navigation bar with an accessible collapse control, a separate collapsible navigation panel with a narrow-screen overlay, responsive toolbar actions, registered page paths, rails, content navigation and the floating host. Connect `NavigationCollapseToggleComponent` to a panel of `createShell` from the Mosaik Angular CDK for a persisted desktop preference.
- **Motion** — components take their durations and curves from the Mosaik theme (`--mosaik-duration-*`, `--mosaik-motion-*`), so they move like the Mosaik elements around them. Applications adjust single components through their `--ngp-*-duration` and `--ngp-*-easing` properties and through inputs such as `badgeEffect`, `animateChanges`, `celebrate`, `enter` and `exit`.
- **Routing and shell from Mosaik** — route paths, URL signals, the navigation registry, context overlays and the application shell come from `@pixel-brewery/mosaik-elements-angular` (`/cdk/routing`, `/cdk/context-overlay`, `/cdk/shell`). `ngpNav` and `ngp-navigation-menu-item` take the `INavItem` of `/cdk/routing`.
- **Collection export** — call `CollectionExportService.open(request)` with the columns of a collection view; it resolves with the chosen columns and format, or with `undefined`. The application decides once where exports open: `provideCollectionExport(surface)`. An `ICollectionExportSurface` has one method, `open(session)`: it binds its controls to the `ICollectionExportSession` and resolves when it has closed; a drawer, a dialog or a page work alike. A view that already has room for the controls can create a session with `createCollectionExportSession` instead.
- **Server-backed tables** — `CollectionTableRows` connects a feature-owned paged query to the Mosaik row provider. It coordinates the responsive view, refresh and stale requests. The source returns counts for every group path and receives the complete path when loading a leaf page. When the source supports grouping by one field, bind `mosaikDataTableSingleGroup` with `mosaikDataTablePreferences` from the Mosaik Angular CDK.
- **Context menus** — `ngp-context-menu` renders a caller-owned Mosaik menu for one item. Use `ngpContextMenuTriggerFor` on an item with `ngpContextMenuValue`, or directly on a Mosaik data table to resolve the row under the pointer. Right-click, the context-menu key and Shift+F10 open the menu. Set `ngpContextMenuOpenOnClick` on a visible action button for touch and pointer use.
- **Activity** — a paged timeline with projected entries and optional read markers, long-text comparisons, and themed chart options with escaped tooltips.
- **Guided tour** — tour contributions, anchors and the `provideTour()` composition over the Mosaik tour overlay.
- **Display pipes and directives** — byte sizes, initials, truncation, hash colours, links, plus pseudo links, hover-reveal, event-propagation stops, infinite scroll, eye dropper and scroll-to-error.
- **Markdown** — a hardened string pipeline and a semantic Angular renderer for documents, compact previews and editor preview hooks. Raw HTML is rendered as text.
- **Widgets** — the dashboard widget registry, the editable widget grid with drag and resize, value summaries with optional hints, and a framework-free layout algebra with a versioned codec.
- **Google Maps adapter** — the optional `/google-maps` import handles browser script loading, projected map content and viewport bounds. The host provides its own key and data loaders.

## Import Options

```typescript
// @pixel-brewery/ngpel-ui — 374 exports
import {
    ActionStripComponent,
    ActionStripContentDirective,
    ActionStripTriggerDirective,
    ActivityLogComponent,
    ActivityLogEntryDirective,
    ActivityLogState /* … */,
} from '@pixel-brewery/ngpel-ui';

// @pixel-brewery/ngpel-ui/markdown — 9 exports
import {
    createMarkdownExtensions,
    createMarkedRenderer,
    escapeMarkdownAttribute,
    escapeMarkdownText,
    IMarkdownRendererOptions,
    MarkdownRenderer /* … */,
} from '@pixel-brewery/ngpel-ui/markdown';

// @pixel-brewery/ngpel-ui/google-maps — 8 exports
import {
    IMapConfiguration,
    MAP_CONFIGURATION,
    MapComponent,
    MapContentDirective,
    MapLoadError,
    MapScriptLoader /* … */,
} from '@pixel-brewery/ngpel-ui/google-maps';

// @pixel-brewery/ngpel-ui/widget — 53 exports
import {
    collectWidgetZones,
    createDefaultWidgetGridLayout,
    IWidget,
    IWidgetData,
    IWidgetEditorCanvasZone,
    IWidgetGridItemDefinition /* … */,
} from '@pixel-brewery/ngpel-ui/widget';
```

## Peer Dependencies

| Package                                     | Range                           |
| ------------------------------------------- | ------------------------------- |
| `@angular/cdk`                              | `>=22.0.0 <23.0.0` _(optional)_ |
| `@angular/common`                           | `>=22.0.0 <23.0.0`              |
| `@angular/core`                             | `>=22.0.0 <23.0.0`              |
| `@angular/forms`                            | `>=22.0.0 <23.0.0`              |
| `@angular/google-maps`                      | `>=22.0.0 <23.0.0` _(optional)_ |
| `@angular/platform-browser`                 | `>=22.0.0 <23.0.0`              |
| `@angular/router`                           | `>=22.0.0 <23.0.0`              |
| `@codemirror/autocomplete`                  | `>=6.0.0` _(optional)_          |
| `@codemirror/commands`                      | `>=6.0.0` _(optional)_          |
| `@codemirror/lang-html`                     | `>=6.0.0` _(optional)_          |
| `@codemirror/lang-markdown`                 | `>=6.0.0` _(optional)_          |
| `@codemirror/language`                      | `>=6.0.0` _(optional)_          |
| `@codemirror/search`                        | `>=6.0.0` _(optional)_          |
| `@codemirror/state`                         | `>=6.0.0` _(optional)_          |
| `@codemirror/view`                          | `>=6.0.0` _(optional)_          |
| `@googlemaps/markerclusterer`               | `>=2.6.2 <3` _(optional)_       |
| `@lezer/highlight`                          | `>=1.2.0` _(optional)_          |
| `@pixel-brewery/markdowner-core`            | `>=0.1.204`                     |
| `@pixel-brewery/mosaik-elements`            | `>=0.1.231` _(optional)_        |
| `@pixel-brewery/mosaik-elements-angular`    | `>=0.1.231` _(optional)_        |
| `@pixel-brewery/mosaik-elements-foundation` | `>=0.1.231` _(optional)_        |
| `@pixel-brewery/ngpel-core`                 | `0.0.41`                        |
| `@pixel-brewery/ngpel-mvp`                  | `0.0.41`                        |
| `marked`                                    | `>=18.0.0`                      |
| `rxjs`                                      | `>=7.8.0 <8.0.0`                |

## Quick Start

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

## Layer

Layer 1 — depends on `@pixel-brewery/ngpel-core`, `@pixel-brewery/ngpel-mvp`. A package imports only packages of a strictly lower layer.

## What stays in the application

Theme tokens, translation catalogues, product-specific layouts and domain views stay in the application. For Mosaik controls, use Mosaik Angular and Foundation 0.1.231 or later and import the providers from their Angular component entry points, for example `provideCalendarIntl` from `@pixel-brewery/mosaik-elements-angular/components/calendar`. Import Signal Forms validators and status classes from `@pixel-brewery/mosaik-elements-angular`. Import the providers for ngPEL components from ngPEL. Mosaik and CodeMirror are optional peers: install them only for the components that render through them.

## Standard-only filtering

Bind `FilterBarComponent` with `[advancedModeEnabled]="false"` when a consumer supports only standard key/value filters. The default is `true`, preserving the Standard/Advanced mode selector. Standard-only bars keep the shared card, header, fields and footer, hide the mode selector and reject attempts to activate Advanced mode. Advanced values supplied through `value` or the active-filter preference reset the bar to empty Standard fields without emitting `filterChange`; they are not converted into a partial standard query. A later standard field edit or explicit reset emits normal standard values. Restricting a currently advanced bar also changes its displayed mode silently. Applications remain responsible for validating the filter shapes accepted by their query and saved-filter adapters.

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
- Condition Group reports `(removeGroupRequested)` for removal. `FilePreviewPipe` remains available from ngPEL for converting browser files into thumbnail previews with automatic object URL cleanup. `resolveDynamicFormLayoutClasses` remains available for caller-owned Tailwind layouts.
