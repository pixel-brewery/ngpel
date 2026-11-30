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
            '**State helpers** — `BusyScope` for named busy states, `destroyBag` for teardown, `ENV` and `TOAST_VISIBILITY` as host-supplied contracts.',
            '**Cache registrars** — a signal-backed and an RxJS-backed registry with change notifications.',
            '**Calendar days** — `toCalendarDate`, `fromCalendarDate` and `normalizeCalendarDate` preserve date-only fields and read older ISO values.',
            '**Image uploads** — `ImageUploadPreparationService` preserves files within the byte limit and resizes and encodes larger images in the browser.',
            '**Audio** — `AudioLevelMonitor` measures a borrowed microphone stream without stopping its tracks; the worklet loader can use a same-origin asset.',
            '**Contextual create actions** — `provideQuickCreate` and `withQuickCreateItems` collect feature actions and resolve what is available at the time of lookup or execution.',
            '**Operation queue** — `provideOperationQueue` gives Angular applications delayed optimistic operations with rollback, retry, lifecycle events and a stable idempotency key.',
            '**Search** — provider results can arrive progressively in registry order. Cancellation discards superseded results, and activation rechecks availability and access.',
            '**Concerns as subpaths** — RxJS operators, storage, browser ports, notifications, updates, audio, search and the operation queue, each tree-shakable on its own.',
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
            'The presentation layer: every component, directive and pipe the products share — the AI surfaces, the media tools, the collection view, the guided tour and the dashboard widget grid — plus a safe markdown pipeline.',
        features: [
            '**AI surfaces** — the AI beam that marks AI-produced content (one shared frame-rate-capped loop for the whole page), the AI rail with its choice, configuration and result sections, the AI presentation directive and the typewriter.',
            '**Voice and audio** — a live waveform, an activity orb, a signal-quality indicator, the session controls, the immersive session shell with separate preparation and session content and optional idle controls, and the voice-recorder bridge onto the recorder of `ngpel-core`.',
            '**Collections** — table, flow, gallery and calendar views, persisted table column widths and visibility, managed list rows with loading and contextual actions, numeric and named filters, and CSV/Excel export.',
            '**Forms and decisions** — configurable entity and color pickers, asynchronous input suggestions and dynamic radio and multiple-choice fields.',
            '**Media and files** — an Angular file preview pipe, image crop, markup and preview, and an image editor.',
            '**Shell and navigation** — a composable navigation bar with an accessible collapse control, a separate collapsible navigation panel with a narrow-screen overlay, responsive toolbar actions, registered page paths, rails, content navigation and the floating host. Connect `NavigationCollapseToggleComponent` to `createSideNavigationController` from `ngpel-router/shell` for a persisted desktop preference.',
            '**Context drawers** — compose `provideContextOverlayRouting` with `provideContextDrawerTarget` and the application’s Mosaik drawer provider. The feature supplies its allowed modes, lazy content and how to turn the ID and context into drawer data. `resolveDetailData` can restore that data from a direct link.',
            '**Server-backed tables** — `CollectionTableRows` connects a feature-owned paged query to the Mosaik row provider. It coordinates the responsive view, refresh and stale requests. The source returns counts for every group path and receives the complete path when loading a leaf page. When the source supports grouping by one field, bind `mosaikDataTableSingleGroup` with `mosaikDataTablePreferences` from the Mosaik Angular CDK.',
            '**Context menus** — `ngp-context-menu` renders a caller-owned Mosaik menu for one item. Use `ngpContextMenuTriggerFor` on an item with `ngpContextMenuValue`, or directly on a Mosaik data table to resolve the row under the pointer. Right-click, the context-menu key and Shift+F10 open the menu. Set `ngpContextMenuOpenOnClick` on a visible action button for touch and pointer use.',
            '**Activity** — a paged timeline with projected entries and optional read markers, long-text comparisons, and themed chart options with escaped tooltips.',
            '**Guided tour** — tour contributions, anchors and the `provideTour()` composition over the Mosaik tour overlay.',
            '**Display pipes and directives** — byte sizes, initials, truncation, hash colours, links, plus pseudo links, hover-reveal, event-propagation stops, infinite scroll, eye dropper and scroll-to-error.',
            '**Markdown** — a hardened string pipeline and a semantic Angular renderer for documents, compact previews and editor preview hooks. Raw HTML is rendered as text.',
            '**Widgets** — the dashboard widget registry, the editable widget grid with drag and resize, value summaries with optional hints, and a framework-free layout algebra with a versioned codec.',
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
        productSide: `Theme tokens, translation catalogues, product-specific layouts and domain views stay in the application. For Mosaik controls, use Mosaik Angular and Foundation 0.1.208 or later and import the providers from their Angular component entry points, for example \`provideCalendarIntl\` from \`@pixel-brewery/mosaik-elements-angular/components/calendar\`. Import Signal Forms validators and status classes from \`@pixel-brewery/mosaik-elements-angular\`. Import the providers for ngPEL components from ngPEL. Mosaik and CodeMirror are optional peers: install them only for the components that render through them.

## Standard-only filtering

Bind \`FilterBarComponent\` with \`[advancedModeEnabled]="false"\` when a consumer supports only standard key/value filters. The default is \`true\`, preserving the Standard/Advanced mode selector. Standard-only bars keep the shared card, header, fields and footer, hide the mode selector and reject attempts to activate Advanced mode. Advanced values supplied through \`value\` or the active-filter preference reset the bar to empty Standard fields without emitting \`filterChange\`; they are not converted into a partial standard query. A later standard field edit or explicit reset emits normal standard values. Restricting a currently advanced bar also changes its displayed mode silently. Applications remain responsible for validating the filter shapes accepted by their query and saved-filter adapters.

## Migrating to Mosaik controls

- Import the Section, Compound, Dynamic Form, Condition Group and File families from \`@pixel-brewery/mosaik-elements-angular\`. Use their \`mosaik-*\` selectors. Import their schema types, constants and file preview functions from \`@pixel-brewery/mosaik-elements-foundation\`.
- Compose the compound editor with \`mosaik-compound-item\` children. Use \`mosaik-data-compound\` for a collection with registered item templates. Use the published shadow parts for styling and automation. Use a vertical \`mosaik-divider\` in place of \`ngp-leading-line\`.
- Compose \`mosaik-files\` with keyed \`mosaik-file\` children and put each \`mosaik-file-source\` in the \`sources\` slot. File actions expose the file key as \`$event.key\`; selected and rejected source events expose \`$event.files\`.
- Bind Dynamic Form with \`[definition]\`, \`[value]\` and \`(valueChanged)\`. Read \`valid\` and \`canSubmit\` as booleans on the native element. Provide initial answers in the model if the caller needs them before the first edit. Use the field template API when a field needs a custom editor.
- Condition Group reports \`(removeGroupRequested)\` for removal. \`FilePreviewPipe\` remains available from ngPEL for converting browser files into thumbnail previews with automatic object URL cleanup. \`resolveDynamicFormLayoutClasses\` remains available for caller-owned Tailwind layouts.`,
    },
    router: {
        tagline:
            'Route path construction and URL-backed signals, the navigation item registry with its handle scheme, and the responsive application shell controller.',
        features: [
            '**Route paths** — `RoutePath` builds and parses paths without pulling the router, so unauthenticated route files stay light.',
            '**URL state** — `routeParamSignal` and `queryParamSignal` back a signal with the URL, using the codecs from `ngpel-core/storage`.',
            '**Context overlays** — `provideContextOverlayRouting` coordinates lazy targets and browser history on application-selected paths. The URL uses `overlay`, `overlayId` and `overlayContext`, with numeric suffixes for further layers. Inject `ContextOverlayUrl` to build a shareable link with `add` or a return link with `remove`. `ContextOverlayService.closed` emits the address after an interactive close, and `closedOutcome` includes the result.',
            '**Titles and journal** — a route-data title strategy with an injected text resolver, plus a navigator that records where the user came from.',
            '**Navigation registry** — items, guards and a handle scheme (`route:`, `ext:`, `cmd:`) with a dispatcher whose window access is a port.',
            '**Resource links** — features register canonical URLs for named resources with `provideResourceNavigationTarget`. Use `ResourceNavigationRegistry` from `/navigation` to resolve a target key or a source alias and build links to pages or drawers.',
            '**Shell** — a side-navigation controller driven by media queries and persisted through the storage port, and a presentation routes factory.',
        ],
        quickStart: `import { provideRouter } from '@angular/router';
import { RoutePath } from '@pixel-brewery/ngpel-router';
import { provideNavigation, withNavigationItems } from '@pixel-brewery/ngpel-router/navigation';
import { presentationRoutes } from '@pixel-brewery/ngpel-router/shell';

export const ORDERS = RoutePath.create('orders');

export const appConfig = {
    providers: [
        provideRouter(presentationRoutes([orderRoutes], { main: 'orders' })),
        provideNavigation(withNavigationItems([{ id: 'orders', label: 'Orders', handle: \`route:\${ORDERS.path}\`, order: 10 }])),
    ],
};`,
        productSide: 'Route tables, labels, icons, ordering values and the branded system pages stay in the application.',
    },
};
