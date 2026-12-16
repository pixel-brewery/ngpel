import { TestBed } from '@angular/core/testing';
import { MapLoadError } from '@pixel-brewery/ngpel-ui/google-maps';
import { describe, expect, it } from 'vitest';
import { MAP_REGIONS } from './MAP_REGIONS';
import { MapPageViewPresenter } from './MapPageViewPresenter';
import { MapScenario } from './MapScenario';
import { ScenarioMapScriptLoader } from './ScenarioMapScriptLoader';

function setup(): { presenter: MapPageViewPresenter; loader: ScenarioMapScriptLoader } {
    TestBed.configureTestingModule({ providers: [ScenarioMapScriptLoader, MapPageViewPresenter] });
    return { presenter: TestBed.inject(MapPageViewPresenter), loader: TestBed.inject(ScenarioMapScriptLoader) };
}

describe('MapPageViewPresenter', () => {
    it('switches the answer of the script loader and creates the first map again', () => {
        // arrange
        const { presenter, loader } = setup();

        // act
        presenter.selectScenarioCommand.execute(MapScenario.Loading);

        // assert
        expect([loader.scenario(), presenter.attempts()]).toEqual([MapScenario.Loading, ['loading:0']]);
    });

    it('loads the first map again and forgets the last failure', () => {
        // arrange
        const { presenter } = setup();
        presenter.reportLoadErrorCommand.execute(new MapLoadError('load'));

        // act
        presenter.reloadCommand.execute();

        // assert
        expect([presenter.attempts(), presenter.loadSummary()]).toEqual([
            ['missing-key:1'],
            'loadError has not reported a failure for this attempt. mapInitialized, mapClick and authFailure report only on a loaded map.',
        ]);
    });

    it('frames the chosen region', () => {
        // arrange
        const { presenter } = setup();
        const region = MAP_REGIONS[1];

        // act
        presenter.selectRegionCommand.execute(region?.id ?? '');

        // assert
        expect(presenter.region()).toBe(region);
    });

    it('reports the visible bounds the viewport directive reported', () => {
        // arrange
        const { presenter } = setup();
        const bounds = { toUrlValue: () => '1,2,3,4' } as google.maps.LatLngBounds;

        // act
        presenter.reportViewportCommand.execute(bounds);

        // assert
        expect(presenter.viewportSummary()).toBe('viewportChanged reported the visible bounds 1,2,3,4.');
    });
});
