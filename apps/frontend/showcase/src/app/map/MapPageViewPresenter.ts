// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import type { MapLoadError } from '@pixel-brewery/ngpel-ui/google-maps';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMapRegion } from './IMapRegion';
import type { IMapSize } from './IMapSize';
import { MAP_REGIONS } from './MAP_REGIONS';
import { MapScenario, type MapScenarioValue } from './MapScenario';
import { ScenarioMapScriptLoader } from './ScenarioMapScriptLoader';

// #endregion

const SCENARIOS: ReadonlyArray<{ readonly value: MapScenarioValue; readonly label: string }> = [
    { value: MapScenario.MissingKey, label: 'Missing key' },
    { value: MapScenario.Loading, label: 'Loading' },
    { value: MapScenario.NetworkFailure, label: 'Network failure' },
];

const SIZES: ReadonlyArray<IMapSize> = [
    { label: 'Wide', height: '240px', width: '100%' },
    { label: 'Square', height: '320px', width: '320px' },
    { label: 'Tall', height: '480px', width: '100%' },
];

/**
 * The state of the map page: the answer of the script loader, the load attempts of the first map and the region, size
 * and viewport of the second.
 */
@Injectable()
export class MapPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _loader = inject(ScenarioMapScriptLoader);
    private readonly _attempt = signal(0);
    private readonly _lastError = signal<MapLoadError | undefined>(undefined);
    private readonly _visibleBounds = signal<string | undefined>(undefined);
    private readonly _markerClustering = signal(false);
    private readonly _lastEvent = signal('mapInitialized, mapClick and authFailure report only on a loaded map.');
    private readonly _regionId = signal(MAP_REGIONS[0]?.id ?? '');
    private readonly _sizeLabel = signal('Wide');
    private readonly _fitBounds = signal(true);
    private readonly _scenario = this._loader.scenario.asReadonly();
    private readonly _attempts = computed(() => [`${this._scenario()}:${this._attempt()}`]);
    private readonly _region = computed<IMapRegion>(() => MAP_REGIONS.find((region) => region.id === this._regionId()) ?? (MAP_REGIONS[0] as IMapRegion));
    private readonly _size = computed(() => SIZES.find((size) => size.label === this._sizeLabel()) ?? { label: 'Wide', height: '240px', width: '100%' });
    private readonly _options = computed<google.maps.MapOptions>(() => ({
        clickableIcons: false,
        disableDefaultUI: false,
        styles: [{ featureType: 'poi', stylers: [{ visibility: 'off' }] }],
    }));
    private readonly _loadSummary = computed(() => {
        const error = this._lastError();
        const loadState = error ? `loadError reported reason "${error.reason}": ${error.message}` : 'loadError has not reported a failure for this attempt.';
        return `${loadState} ${this._lastEvent()}`;
    });
    private readonly _viewportSummary = computed(() => {
        const bounds = this._visibleBounds();
        return bounds
            ? `viewportChanged reported the visible bounds ${bounds}.`
            : `ngpMapViewport would fit the map to ${this._region().label}; viewportChanged reports once a map is loaded, which needs a Google Maps API key.`;
    });
    private readonly _selectScenarioCommand = command<MapScenarioValue>((scenario) => this.onExecuteSelectScenarioCommand(scenario));
    private readonly _setMarkerClusteringCommand = command<boolean>((markerClustering) => this._markerClustering.set(markerClustering));
    private readonly _reloadCommand = command<void>(() => this.onExecuteReloadCommand());
    private readonly _reportLoadErrorCommand = command<MapLoadError>((error) => this._lastError.set(error));
    private readonly _reportEventCommand = command<string>((event) => this._lastEvent.set(event));
    private readonly _selectRegionCommand = command<string>((regionId) => this._regionId.set(regionId));
    private readonly _selectSizeCommand = command<string>((sizeLabel) => this._sizeLabel.set(sizeLabel));
    private readonly _setFitBoundsCommand = command<boolean>((fitBounds) => this._fitBounds.set(fitBounds));
    private readonly _reportViewportCommand = command<google.maps.LatLngBounds | null>((bounds) => this._visibleBounds.set(bounds?.toUrlValue() ?? undefined));

    // #endregion

    // #region Properties

    /**
     * The selectable answers of the script loader.
     */
    public get scenarios(): ReadonlyArray<{ readonly value: MapScenarioValue; readonly label: string }> {
        return SCENARIOS;
    }

    /**
     * The selectable regions.
     */
    public get regions(): ReadonlyArray<IMapRegion> {
        return MAP_REGIONS;
    }

    /**
     * The selectable reserved sizes of the map.
     */
    public get sizes(): ReadonlyArray<IMapSize> {
        return SIZES;
    }

    /**
     * The answer of the script loader.
     */
    public get scenario(): Signal<MapScenarioValue> {
        return this._scenario;
    }

    /**
     * Whether the first map loads the clustering library too.
     */
    public get markerClustering(): Signal<boolean> {
        return this._markerClustering.asReadonly();
    }

    /**
     * The key of each load attempt of the first map; a new key creates the map again.
     */
    public get attempts(): Signal<ReadonlyArray<string>> {
        return this._attempts;
    }

    /**
     * The framed region.
     */
    public get region(): Signal<IMapRegion> {
        return this._region;
    }

    /**
     * The reserved size of the second map.
     */
    public get size(): Signal<IMapSize> {
        return this._size;
    }

    /**
     * Whether the viewport directive fits the map to the region bounds.
     */
    public get fitBounds(): Signal<boolean> {
        return this._fitBounds.asReadonly();
    }

    /**
     * The map options: the default user interface without points of interest.
     */
    public get options(): Signal<google.maps.MapOptions> {
        return this._options;
    }

    /**
     * Describes the load state of the first map.
     */
    public get loadSummary(): Signal<string> {
        return this._loadSummary;
    }

    /**
     * Describes the bounds the viewport directive reported.
     */
    public get viewportSummary(): Signal<string> {
        return this._viewportSummary;
    }

    /**
     * Switches the answer of the script loader and loads the first map again.
     */
    public get selectScenarioCommand(): Command<MapScenarioValue> {
        return this._selectScenarioCommand;
    }

    /**
     * Turns marker clustering of the first map on or off.
     */
    public get setMarkerClusteringCommand(): Command<boolean> {
        return this._setMarkerClusteringCommand;
    }

    /**
     * Loads the first map again with the current answer.
     */
    public get reloadCommand(): Command<void> {
        return this._reloadCommand;
    }

    /**
     * Records the failure the first map reported.
     */
    public get reportLoadErrorCommand(): Command<MapLoadError> {
        return this._reportLoadErrorCommand;
    }

    /**
     * Records the last output of the first map other than `loadError`.
     */
    public get reportEventCommand(): Command<string> {
        return this._reportEventCommand;
    }

    /**
     * Chooses the framed region.
     */
    public get selectRegionCommand(): Command<string> {
        return this._selectRegionCommand;
    }

    /**
     * Chooses the reserved size of the second map.
     */
    public get selectSizeCommand(): Command<string> {
        return this._selectSizeCommand;
    }

    /**
     * Turns fitting the map to the region bounds on or off.
     */
    public get setFitBoundsCommand(): Command<boolean> {
        return this._setFitBoundsCommand;
    }

    /**
     * Records the visible bounds the viewport directive reported.
     */
    public get reportViewportCommand(): Command<google.maps.LatLngBounds | null> {
        return this._reportViewportCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSelectScenarioCommand(scenario: MapScenarioValue): void {
        this._loader.scenario.set(scenario);
        this._lastError.set(undefined);
    }

    private onExecuteReloadCommand(): void {
        this._lastError.set(undefined);
        this._attempt.update((attempt) => attempt + 1);
    }

    // #endregion
}
