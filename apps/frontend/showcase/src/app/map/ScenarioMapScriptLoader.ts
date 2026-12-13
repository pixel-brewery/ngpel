// #region Imports

import { Injectable, signal } from '@angular/core';
import { MapLoadError, MapScriptLoader } from '@pixel-brewery/ngpel-ui/google-maps';
import { MapScenario, type MapScenarioValue } from './MapScenario';

// #endregion

const FAILURE_DELAY_IN_MILLISECONDS = 900;

/**
 * A map script loader for the map demo: it runs the real loader, or simulates a script that keeps loading or fails, so
 * every state of `ngp-map` can be shown without a Google Maps API key.
 */
@Injectable()
export class ScenarioMapScriptLoader extends MapScriptLoader {
    // #region Properties

    /**
     * How the next load answers.
     */
    public readonly scenario = signal<MapScenarioValue>(MapScenario.MissingKey);

    // #endregion

    // #region Methods

    /**
     * Loads the map script as the current scenario decides.
     */
    public override load(): Promise<void> {
        switch (this.scenario()) {
            case MapScenario.Loading:
                return new Promise<void>(() => undefined);
            case MapScenario.NetworkFailure:
                return new Promise<void>((_, reject) => {
                    setTimeout(() => reject(new MapLoadError('load')), FAILURE_DELAY_IN_MILLISECONDS);
                });
            default:
                return super.load();
        }
    }

    /**
     * Loads the map script and the clustering library as the current scenario decides.
     */
    public override loadMarkerClusterer(): Promise<void> {
        return this.scenario() === MapScenario.MissingKey ? super.loadMarkerClusterer() : this.load();
    }

    // #endregion
}
