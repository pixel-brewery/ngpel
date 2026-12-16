/**
 * The hand-written prose of every package: the tagline, the feature bullets, the quick start and
 * what deliberately stays in the application. `tools/render-package-docs.mjs` renders it into
 * `libs/<name>/README.md` and `.docs/packages/<name>/index.md`, filling in the mechanical parts
 * (entry points, export counts, peer ranges, layer) from `tools/packages.json` and the barrels.
 */
export const CONTENT = {
    core: {
        tagline:
            'Application foundation: the composition kernel every other package builds on, the RFC 9457 result envelope, and the cross-cutting runtime services each product used to re-solve.',
        features: [
            '**Feature composition** — `provide<Feature>(config?, ...with<Option>())` built on `createFeature`, `composeProviders` and `validateFeatures`, which reject duplicate ids, a second non-multi feature of one kind and declared incompatibilities.',
            '**Result envelope** — `IApiResult` with RFC 9457 problem details, `isProblemDetail` detecting both the problem media type and a problem-shaped body, and `ApiResultError` for the throwing path.',
            '**Event hub** — `provideEventHub` scopes typed events and their listeners to an Angular injector. A configured set of event keys can expose their latest payload through a read-only signal.',
            '**RxJS collection and result helpers** — `loadCompleteOffsetCollection` reads all offset pages sequentially with cancellation and configurable page and item limits. `unwrapApiResultOrThrow` exposes successful data or raises `ApiResultError` with its problem details.',
            '**State helpers** — `destroyBag` for teardown, `ENV` and `TOAST_VISIBILITY` as host-supplied contracts.',
            '**Cache registrar** — `ReactiveCacheRegistrar`, an RxJS-backed registry with change notifications.',
            '**Calendar days** — `toCalendarDate`, `fromCalendarDate` and `normalizeCalendarDate` preserve date-only fields and read older ISO values.',
            '**Image uploads** — `ImageUploadPreparationService` preserves files within the byte limit and resizes and encodes larger images in the browser.',
            '**Audio** — `AudioLevelMonitor` measures a borrowed microphone stream without stopping its tracks; the worklet loader can use a same-origin asset.',
            '**Contextual create actions** — `provideQuickCreate` and `withQuickCreateItems` collect feature actions and resolve what is available at the time of lookup or execution.',
            '**Operation queue** — `provideOperationQueue` gives Angular applications delayed optimistic operations with rollback, retry, lifecycle events and a stable idempotency key.',
            '**Search** — provider results can arrive progressively in registry order. Cancellation discards superseded results, and activation rechecks availability and access.',
            '**Concerns as subpaths** — RxJS operators, storage, browser ports, notifications, audio, search and the operation queue, each tree-shakable on its own.',
        ],
        quickStart: `import { type ApplicationConfig } from '@angular/core';
import { composeProviders, createFeature, featureKind, type IFeature } from '@pixel-brewery/ngpel-core';

type ThemeKind = 'palette';
const ThemeKinds = { Palette: featureKind<ThemeKind>('palette') } as const;

export function withPalette(name: string): IFeature<ThemeKind> {
    return createFeature('palette', ThemeKinds.Palette, [{ provide: PALETTE, useValue: name }]);
}

export function provideTheme(...features: ReadonlyArray<IFeature<ThemeKind>>): EnvironmentProviders {
    return makeEnvironmentProviders(composeProviders([ThemeService], features));
}

// Composed once in the application configuration:
export const appConfig: ApplicationConfig = { providers: [provideTheme(withPalette('joy'))] };`,
        productSide:
            'Environment values, API roots, themes, translation keys, permission catalogues and every product feature registration stay in the application.',
    },
    mvp: {
        tagline:
            'The Model-View-Presenter pattern as a package: a presenter base class, behaviors that compose onto it, the view host that resolves the presenter, and the command and ref primitives they are built from.',
        features: [
            '**Presenters** — `ViewPresenter` owns the lifecycle: an `initialize()`/`dispose()` pair, a loading counter, an abort signal per run and subscription bookkeeping.',
            '**Behaviors** — `Closeable`, `Hydratable`, `Lockable`, `Pageable`, `Refreshable`, `Mentionable` and `Trackable` add composable capabilities; `withUndoRedo` connects a tracked model to undo/redo commands.',
            '**Views** — `View` resolves its presenter through `VIEW_PRESENTER`, so a component never constructs one itself.',
            '**Commands** — `command`, `asyncCommand`, `asyncAwaitCommand` and `compositeCommand`: an executable with a `canExecute` signal that reports its own loading state.',
            '**Controllers** — `usePresenterController` binds a behavior-only unit to the presenter that created it, `useController` does the same for a component.',
            '**Mentions** — `ViewMentionRegistry` registers selectable view context, supports contributor sources and removes registrations with their presenter.',
            '**Item actions** — `ViewItemActionRegistry` composes feature actions for a mentionable view. `ViewItemActionable` resolves current items and checks availability and choice state at activation.',
            '**Signals** — `SignalSubject`, signal `pipe`/`map` and `trackableSignal` provide observation, derived state and bounded undo/redo history.',
            '**Refs** — `LoadingRef`, `AbortRef`, `DisposableRef`, `InitializableRef` and `LockRef`, the structural vocabulary presenters, behaviors and commands share.',
        ],
        quickStart: `import { Component, Injectable, signal } from '@angular/core';
import { command, type Command, View, VIEW_PRESENTER, ViewPresenter } from '@pixel-brewery/ngpel-mvp';

@Injectable()
export class OrderListViewPresenter extends ViewPresenter {
    private readonly _orders = signal<ReadonlyArray<IOrder>>([]);

    public readonly reload: Command<void> = command(() => this.load());

    public get orders(): Signal<ReadonlyArray<IOrder>> {
        return this._orders.asReadonly();
    }
}

@Component({
    selector: 'app-order-list',
    providers: [{ provide: VIEW_PRESENTER, useClass: OrderListViewPresenter }],
    template: \`<button type="button" (click)="presenter.reload.execute()">Reload</button>\`,
})
export class OrderListView extends View<OrderListViewPresenter> {}`,
        productSide: 'The presenters themselves, their API calls and every view template stay in the application; this package only supplies the pattern.',
    },
    ui: {
        tagline:
            'The presentation layer: every component, directive and pipe the products share — the AI surfaces, the media tools, the collection view and the guided tour — plus a safe markdown pipeline.',
        features: [
            '**AI surfaces** — the AI beam that marks AI-produced content (one shared frame-rate-capped loop for the whole page), the AI rail with its choice, configuration and result sections, and the AI presentation directive. The typewriter comes from Mosaik (`mosaikTypewriter` of `@pixel-brewery/mosaik-elements-angular/cdk/typewriter`).',
            '**Voice and audio** — an activity orb over the Mosaik audio visualizer, a signal-quality indicator, the session controls, the immersive session shell with separate preparation and session content and optional idle controls, and the voice-recorder bridge onto the recorder of `ngpel-core`.',
            '**Collections** — table, flow, gallery and calendar views, persisted table column widths and visibility, managed list rows with loading and contextual actions, numeric and named filters, and a headless export: ngpel owns the columns, formats, selection and outcome, the application owns the user interface.',
            '**Forms and decisions** — configurable entity and color pickers, asynchronous input suggestions and dynamic radio and multiple-choice fields.',
            '**Media and files** — an Angular file preview pipe, image crop, markup and preview, and an image editor.',
            '**Shell and navigation** — a composable navigation bar with an accessible collapse control, a separate collapsible navigation panel with a narrow-screen overlay, responsive toolbar actions, registered page paths, rails, content navigation and the floating host. Connect `NavigationCollapseToggleComponent` to a panel of `createShell` from the Mosaik Angular CDK for a persisted desktop preference.',
            '**Motion** — components take their durations and curves from the Mosaik theme (`--mosaik-duration-*`, `--mosaik-motion-*`), so they move like the Mosaik elements around them. Applications adjust single components through their `--ngp-*-duration` and `--ngp-*-easing` properties and through inputs such as `badgeEffect`, `animateChanges`, `celebrate`, `enter` and `exit`.',
            '**Routing and shell from Mosaik** — route paths, URL signals, the navigation registry, context overlays and the application shell come from `@pixel-brewery/mosaik-elements-angular` (`/cdk/routing`, `/cdk/context-overlay`, `/cdk/shell`). `ngpNav` and `ngp-navigation-menu-item` take the `INavItem` of `/cdk/routing`.',
            '**Collection export** — call `CollectionExportService.open(request)` with the columns of a collection view; it resolves with the chosen columns and format, or with `undefined`. The application decides once where exports open: `provideCollectionExport(surface)`. An `ICollectionExportSurface` has one method, `open(session)`: it binds its controls to the `ICollectionExportSession` and resolves when it has closed; a drawer, a dialog or a page work alike. A view that already has room for the controls can create a session with `createCollectionExportSession` instead.',
            '**Server-backed tables** — `CollectionTableRows` connects a feature-owned paged query to the Mosaik row provider. It coordinates the responsive view, refresh and stale requests. The source returns counts for every group path and receives the complete path when loading a leaf page. When the source supports grouping by one field, bind `mosaikDataTableSingleGroup` with `mosaikDataTablePreferences` from the Mosaik Angular CDK.',
            '**Context menus** — come from Mosaik: bind `mosaikContextMenuFor` and `mosaikContextMenuValue` of `@pixel-brewery/mosaik-elements-angular/cdk/context-menu` to a `mosaik-context-menu`. The collection list takes such a menu through its `contextMenu` input.',
            '**Activity** — a paged timeline with projected entries and optional read markers, and themed chart options with escaped tooltips. Long-text comparisons come from Mosaik: bind `beforeText` and `afterText` of `mosaik-text-diff` (`TextDiffComponent` from `@pixel-brewery/mosaik-elements-angular/components/text-diff`).',
            '**Guided tour** — tour contributions, anchors and the `provideTour()` composition over the Mosaik tour overlay.',
            '**Display pipes and directives** — byte sizes, initials, truncation, hash colours, links, plus pseudo links, event-propagation stops, eye dropper and scroll-to-error. Hover reveal, infinite scroll and the back-to-top button come from Mosaik (`/cdk/hover-reveal`, `/cdk/infinite-scroll`, `mosaik-back-top`).',
            '**Markdown** — a hardened string pipeline and a semantic Angular renderer for documents, compact previews and editor preview hooks. Raw HTML is rendered as text.',
            '**Google Maps adapter** — the optional `/google-maps` import handles browser script loading, projected map content and viewport bounds. The host provides its own key and data loaders.',
        ],
        quickStart: `import { Component } from '@angular/core';
import { BytesPipe, InitialsPipe, PseudoLinkDirective } from '@pixel-brewery/ngpel-ui';

@Component({
    selector: 'app-file-row',
    imports: [BytesPipe, InitialsPipe, PseudoLinkDirective],
    template: \`
        <span>{{ file.owner | ngpInitials }}</span>
        <span [ngpPseudoLink]="file.url">{{ file.name }}</span>
        <span>{{ file.size | ngpBytes }}</span>
    \`,
})
export class FileRowComponent {}`,
        productSide: `Theme tokens, translation catalogues, product-specific layouts and domain views stay in the application. For Mosaik controls, use Mosaik Angular and Foundation 0.1.255 or later and import the providers from their Angular component entry points, for example \`provideCalendarIntl\` from \`@pixel-brewery/mosaik-elements-angular/components/calendar\`. Import Signal Forms validators and status classes from \`@pixel-brewery/mosaik-elements-angular\`. Import the providers for ngPEL components from ngPEL. Mosaik and CodeMirror are optional peers: install them only for the components that render through them.

## Application providers

Some building blocks rely on services the application registers once:

- \`ngp-rail-actions\` animates through Mosaik's \`mosaikAnimate\`: add \`provideAnimate()\` from \`@pixel-brewery/mosaik-elements-angular/cdk/animations\`.
- \`ngp-ai-rail\` and \`ngpVoiceRecorder\` dictate through the audio services of \`ngpel-core\`: add \`provideAudioRecorder(...)\` with a transcriber, and \`provideAudioInputDevices()\`.
- \`ngpExpandableMultiline\` translates its action labels when Mosaik's \`TranslateService\` is provided and shows English labels otherwise.

## Standard-only filtering

Bind \`FilterBarComponent\` with \`[advancedModeEnabled]="false"\` when a consumer supports only standard key/value filters. The default is \`true\`, preserving the Standard/Advanced mode selector. Standard-only bars keep the shared card, header, fields and footer, hide the mode selector and reject attempts to activate Advanced mode. Advanced values supplied through \`value\` or the active-filter preference reset the bar to empty Standard fields without emitting \`filterChange\`; they are not converted into a partial standard query. A later standard field edit or explicit reset emits normal standard values. Restricting a currently advanced bar also changes its displayed mode silently. Applications remain responsible for validating the filter shapes accepted by their query and saved-filter adapters.

## Migrating from ngpel-mvp commands

ngpel-ui no longer depends on \`@pixel-brewery/ngpel-mvp\`. Its components take inputs and emit outputs, and its controllers expose methods; bind your presenter's commands in the view.

- \`ngp-picker-create-action\`: replace \`[createCommand]="presenter.create"\` with \`[disabled]="!presenter.create.canExecute()" (create)="presenter.create.execute()"\`.
- \`ngp-ai-rail-choice\`: replace \`[executeCommand]\` with \`(execute)\` and \`[configurationExecuteCommand]\` with \`(configurationExecute)\`; both emit the value the command received. Bind \`[disabled]\` to the command's \`canExecute()\`. A choice without \`disabled\` is now enabled even when nothing listens to it.
- \`IPagePathLevel\`: replace \`command\` with \`navigate: () => command.execute()\` and \`disabled: !command.canExecute()\`.
- \`createFilterController(config)\` returns the \`IFilterController\` itself instead of a \`usePresenterController\` factory; create it in an injection context. \`toggleFilterCommand\`, \`closeFilterCommand\`, \`applyFilterCommand\`, \`saveFilterCommand\`, \`applySavedFilterCommand\` and \`deleteSavedFilterCommand\` are now the methods \`toggleFilter()\`, \`closeFilter()\`, \`applyFilter(values)\`, \`saveFilter(request)\`, \`applySavedFilter(id)\` and \`deleteSavedFilter(id)\`. The controller no longer has a \`host\`.
- \`IActivityLogController\`: \`reloadCommand.execute()\` and \`loadMoreCommand.execute()\` are now \`reload()\` and \`loadMore()\`.
- \`ngp-page-toolbar\` reads the disabled state of its actions from their reflected \`disabled\` attribute, so it works with any command directive or plain \`[disabled]\` binding.

## Migrating from ngpel-router

\`@pixel-brewery/ngpel-router\` and \`@pixel-brewery/ngpel-ui/context-overlay\` have moved to Mosaik Angular 0.1.231.

- Import route paths, URL signals, titles, the navigator, the navigation registry and the context overlay service from \`@pixel-brewery/mosaik-elements-angular/cdk/routing\`.
- Navigation features are \`INavigationFeature\`; they no longer use \`IFeature\` of ngpel-core.
- Replace \`provideContextDrawerTarget\` with \`provideContextOverlayTarget\` and the surface \`inDrawer()\` from \`/cdk/context-overlay\`. \`inDialog()\` and \`inSheet()\` open the same target elsewhere.
- Replace \`createSideNavigationController\` with \`createShell\` from \`/cdk/shell\`. Pass the previous storage keys as \`storageKeys\` so people keep their preferences.
- \`presentationRoutes\` has no replacement: the route table belongs to the application.

## Migrating to Mosaik controls

- Import the Section, Compound, Dynamic Form, Condition Group and File families from \`@pixel-brewery/mosaik-elements-angular\`. Use their \`mosaik-*\` selectors. Import their schema types, constants and file preview functions from \`@pixel-brewery/mosaik-elements-foundation\`.
- Compose the compound editor with \`mosaik-compound-item\` children. Use \`mosaik-data-compound\` for a collection with registered item templates. Use the published shadow parts for styling and automation. Use a vertical \`mosaik-divider\` in place of \`ngp-leading-line\`.
- Compose \`mosaik-files\` with keyed \`mosaik-file\` children and put each \`mosaik-file-source\` in the \`sources\` slot. File actions expose the file key as \`$event.key\`; selected and rejected source events expose \`$event.files\`.
- Bind Dynamic Form with \`[definition]\`, \`[value]\` and \`(valueChanged)\`. Read \`valid\` and \`canSubmit\` as booleans on the native element. Provide initial answers in the model if the caller needs them before the first edit. Use the field template API when a field needs a custom editor.
- Replace \`ngp-activity-text-change\` and \`diffActivityText\` with \`mosaik-text-diff\`: pass both texts as \`beforeText\` and \`afterText\`. Runs of unchanged paragraphs collapse into a disclosure, and its labels come from the element's \`intl\` instead of the \`unchangedLabel\`, \`beforeLabel\` and \`afterLabel\` inputs.
- The dashboard widget grid has left ngpel: \`@pixel-brewery/ngpel-ui/widget\` and \`WIDGET_TOUR_TARGETS\` are gone. The widget registry, grid, layout algebra and codec are owned by the product that uses them.
- \`ngp-audit-log\` has left ngpel: \`AuditLogComponent\`, \`IAuditLogChange\`, \`IAuditLogChangeGroup\` and the \`AuditLog*\` label, icon, value and side types are gone. Render each entry of \`ngp-activity-log\` with your own template through \`ngpActivityLogEntry\`, and compare long texts with \`mosaik-text-diff\`.
- The image preview pipe is now named \`ngpImagePreviewImage\` like every other ngpel pipe: replace \`| imagePreviewImage\` with \`| ngpImagePreviewImage\`. The bare attribute \`<div ngpImagePreviewGroup>\` previews the descendant images.
- ngpel components name their icons with the kebab-case alias vocabulary of \`@pixel-brewery/mosaik-icons\` (\`close\`, \`chevron-left\`, \`microphone\`, \`volume-off\`, …). An application that registered camelCase names for them can drop those registrations.
- \`ngp-immersive-session-shell\` fills its container and adapts to that container's size instead of the viewport. It no longer claims \`100dvh\` on its own: a full-screen session gives the shell a full-height container, and an embedded one gives it the frame it should fill. A transcript sheet that replaces the rail follows the shell's width (below 60rem in the orb layout).
- \`ngp-ai-rail\` with an \`emptyText\` opens the result section with that message when a request ends without a result; without one, it returns to the section the request started from.
- Condition Group reports \`(removeGroupRequested)\` for removal.
- \`ngp-ai-beam\`, \`ngp-action-strip\`, \`ngp-picker-create-action\`, the dynamic-size virtual scroll directives, \`resolveDynamicFormLayoutClasses\` and the \`Chunk\`, \`HashBrush*\`, \`FilePreview\`, \`Boolean\`, \`Lookup\` and \`Signal\` pipes have left ngpel. Use Mosaik's beam, actionbar and popup, and the virtualization of \`cdk/rendering\`; keep a pipe or layout helper in the application that needs it.
- \`@pixel-brewery/ngpel-core/update\`, the signal cache registrar, \`BusyScope\`, \`BusyScopeService\` and \`matchResult\` have left ngpel-core. An application that needs an update flow, a signal cache or a busy scope keeps its own; \`LoadingRef\` from Presenter covers busy states.`,
    },
};
