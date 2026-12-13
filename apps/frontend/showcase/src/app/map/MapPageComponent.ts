// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MapComponent, MapContentDirective, MapScriptLoader, MapViewportDirective, type MapLoadError } from '@pixel-brewery/ngpel-ui/google-maps';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import type { IMapRegion } from './IMapRegion';
import { MAP_REGIONS } from './MAP_REGIONS';
import { MapScenario, type MapScenarioValue } from './MapScenario';
import { ScenarioMapScriptLoader } from './ScenarioMapScriptLoader';

// #endregion

/**
 * `ngp-map` with `ngpMapContent` and `ngpMapViewport`, one section per use case:
 *
 * - the load states: the real loader without an API key, a script that keeps loading and a script that fails;
 * - the camera, size and overlay inputs that apply once Google Maps is loaded.
 *
 * @remarks
 * The showcase configures no Google Maps API key, so the map itself never renders here. A real map needs an
 * application-owned key registered with `provideMap({ apiKey })`.
 */
@Component({
    selector: 'app-map-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        DemoPageComponent,
        DemoSectionComponent,
        MapComponent,
        MapContentDirective,
        MapViewportDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [ScenarioMapScriptLoader, { provide: MapScriptLoader, useExisting: ScenarioMapScriptLoader }],
    template: `
        <app-demo-page
            heading="Map"
            description="Angular Google Maps with an on-demand SDK, a loading placeholder, a failure state and deferred overlays. Google Maps needs an API key that the application registers with provideMap; this showcase has none, so it shows every state up to the point where the SDK would load."
        >
            <app-demo-section
                heading="1. Load states"
                description="Missing key runs the real loader: without provideMap it fails at once with a configuration error. Loading and Network failure replace the script loader to show the placeholder and a failed download. Marker clustering also loads the clustering library first."
            >
                <mosaik-segment appDemoControls aria-label="Loader answer">
                    @for (option of scenarios; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="scenario() === option.value"
                            (checked)="selectScenario(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Marker clustering"
                    [isChecked]="markerClustering()"
                    (checked)="markerClustering.set(true)"
                    (unchecked)="markerClustering.set(false)"
                />
                <mosaik-button appDemoControls label="Load again" icon="redo" appearance="soft" (click)="reload()" />
                @for (attempt of attempts(); track attempt) {
                    <ngp-map
                        label="Office locations"
                        loadingLabel="Loading the map"
                        errorLabel="The map is unavailable"
                        height="320px"
                        [markerClustering]="markerClustering()"
                        [options]="options()"
                        (loadError)="onLoadError($event)"
                        (mapInitialized)="lastEvent.set('mapInitialized reported the native map.')"
                        (mapClick)="lastEvent.set('mapClick reported a click on the map.')"
                        (authFailure)="lastEvent.set('authFailure reported a rejected API key.')"
                    />
                }
                <mosaik-text [text]="loadSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Camera, size and overlays"
                description="The region sets the center and zoom inputs and the bounds of ngpMapViewport, which an ngpMapContent template places on the loaded map; the viewport then reports the visible bounds. Height and width reserve the space of the placeholder, the failure state and the map alike."
            >
                <mosaik-segment appDemoControls aria-label="Region">
                    @for (option of regions; track option.id) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.id"
                            [isChecked]="region().id === option.id"
                            (checked)="regionId.set(option.id)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Size">
                    @for (option of sizes; track option.label) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.label"
                            [isChecked]="size().label === option.label"
                            (checked)="sizeLabel.set(option.label)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Fit to bounds"
                    [isChecked]="fitBounds()"
                    (checked)="fitBounds.set(true)"
                    (unchecked)="fitBounds.set(false)"
                />
                <ngp-map
                    [label]="region().label + ' map'"
                    loadingLabel="Loading the map"
                    errorLabel="Google Maps is not available here"
                    [height]="size().height"
                    [width]="size().width"
                    [center]="region().center"
                    [zoom]="region().zoom"
                    [options]="options()"
                >
                    <ng-template ngpMapContent>
                        <ng-container [ngpMapViewport]="fitBounds() ? region().bounds : null" (viewportChanged)="onViewportChanged($event)" />
                    </ng-template>
                </ngp-map>
                <mosaik-text [text]="viewportSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class MapPageComponent {
    // #region Fields

    private readonly _loader = inject(ScenarioMapScriptLoader);
    private readonly _attempt = signal(0);
    private readonly _lastError = signal<MapLoadError | undefined>(undefined);
    private readonly _visibleBounds = signal<string | undefined>(undefined);

    // #endregion

    // #region Properties

    /**
     * The selectable answers of the script loader.
     */
    protected readonly scenarios: ReadonlyArray<{ readonly value: MapScenarioValue; readonly label: string }> = [
        { value: MapScenario.MissingKey, label: 'Missing key' },
        { value: MapScenario.Loading, label: 'Loading' },
        { value: MapScenario.NetworkFailure, label: 'Network failure' },
    ];

    /**
     * The selectable regions.
     */
    protected readonly regions = MAP_REGIONS;

    /**
     * The selectable reserved sizes of the map.
     */
    protected readonly sizes: ReadonlyArray<{ readonly label: string; readonly height: string; readonly width: string }> = [
        { label: 'Wide', height: '240px', width: '100%' },
        { label: 'Square', height: '320px', width: '320px' },
        { label: 'Tall', height: '480px', width: '100%' },
    ];

    /**
     * The answer of the script loader.
     */
    protected readonly scenario = this._loader.scenario.asReadonly();

    /**
     * Whether the first map loads the clustering library too.
     */
    protected readonly markerClustering = signal(false);

    /**
     * The key of each load attempt of the first map; a new key creates the map again.
     */
    protected readonly attempts = computed(() => [`${this.scenario()}:${this._attempt()}`]);

    /**
     * The last output of the first map other than `loadError`.
     */
    protected readonly lastEvent = signal('mapInitialized, mapClick and authFailure report only on a loaded map.');

    /**
     * The key of the framed region.
     */
    protected readonly regionId = signal(MAP_REGIONS[0]?.id ?? '');

    /**
     * The framed region.
     */
    protected readonly region = computed<IMapRegion>(() => MAP_REGIONS.find((region) => region.id === this.regionId()) ?? (MAP_REGIONS[0] as IMapRegion));

    /**
     * The label of the reserved size.
     */
    protected readonly sizeLabel = signal('Wide');

    /**
     * The reserved size of the second map.
     */
    protected readonly size = computed(() => this.sizes.find((size) => size.label === this.sizeLabel()) ?? { label: 'Wide', height: '240px', width: '100%' });

    /**
     * Whether the viewport directive fits the map to the region bounds.
     */
    protected readonly fitBounds = signal(true);

    /**
     * The map options: the default user interface without points of interest.
     */
    protected readonly options = computed<google.maps.MapOptions>(() => ({
        clickableIcons: false,
        disableDefaultUI: false,
        styles: [{ featureType: 'poi', stylers: [{ visibility: 'off' }] }],
    }));

    /**
     * Describes the load state of the first map.
     */
    protected readonly loadSummary = computed(() => {
        const error = this._lastError();
        const loadState = error ? `loadError reported reason "${error.reason}": ${error.message}` : 'loadError has not reported a failure for this attempt.';
        return `${loadState} ${this.lastEvent()}`;
    });

    /**
     * Describes the bounds the viewport directive reported.
     */
    protected readonly viewportSummary = computed(() => {
        const bounds = this._visibleBounds();
        return bounds
            ? `viewportChanged reported the visible bounds ${bounds}.`
            : `ngpMapViewport would fit the map to ${this.region().label}; viewportChanged reports once a map is loaded, which needs a Google Maps API key.`;
    });

    // #endregion

    // #region Methods

    /**
     * Switches the answer of the script loader and loads the first map again.
     */
    protected selectScenario(scenario: MapScenarioValue): void {
        this._loader.scenario.set(scenario);
        this._lastError.set(undefined);
    }

    /**
     * Loads the first map again with the current answer.
     */
    protected reload(): void {
        this._lastError.set(undefined);
        this._attempt.update((attempt) => attempt + 1);
    }

    /**
     * Records the failure the first map reported.
     */
    protected onLoadError(error: MapLoadError): void {
        this._lastError.set(error);
    }

    /**
     * Records the visible bounds the viewport directive reported.
     */
    protected onViewportChanged(bounds: google.maps.LatLngBounds | null): void {
        this._visibleBounds.set(bounds?.toUrlValue() ?? undefined);
    }

    // #endregion
}
