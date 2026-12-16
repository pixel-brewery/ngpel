// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MapComponent, MapContentDirective, MapScriptLoader, MapViewportDirective } from '@pixel-brewery/ngpel-ui/google-maps';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { MapPageViewPresenter } from './MapPageViewPresenter';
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
    templateUrl: './MapPageView.html',
    styleUrl: './MapPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CommandDirective,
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
    providers: [ScenarioMapScriptLoader, { provide: MapScriptLoader, useExisting: ScenarioMapScriptLoader }, provideViewPresenter(MapPageViewPresenter)],
})
export class MapPageView extends View<MapPageViewPresenter> {}
