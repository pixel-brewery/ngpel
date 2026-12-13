// #region Imports

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { SelectComponent, SelectItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/select';
import { SliderComponent } from '@pixel-brewery/mosaik-elements-angular/components/slider';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import {
    AiBeamComponent,
    AiBeamDirective,
    AiDirective,
    type AiAttention,
    type AiBeamPalette,
    type AiBeamPreset,
    type AiBeamTheme,
} from '@pixel-brewery/ngpel-ui';
import { Subscription, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

const GENERATION_IN_MILLISECONDS = 2400;

/**
 * `ngp-ai-beam`, its structural shorthand `*ngpAiBeam` and the `ngpAi` marker, one section per use case:
 *
 * - every preset, palette and theme of the beam, switched on and off live;
 * - the intensity inputs, with and without the preset defaults;
 * - the structural shorthand around a single element while a simulated generation runs;
 * - the `ngpAi` marker on Mosaik inputs and plain content, with its variant, border color and attention treatment.
 */
@Component({
    selector: 'app-ai-beam-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AiBeamComponent,
        AiBeamDirective,
        AiDirective,
        ButtonComponent,
        CardComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        SegmentComponent,
        SegmentItemComponent,
        SelectComponent,
        SelectItemComponent,
        SliderComponent,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="AI beam and AI marker"
            description="The visual language for content an AI produces: an animated beam around any element, its structural shorthand for a single element, and a marker that tints Mosaik controls whose value came from an AI."
        >
            <app-demo-section
                heading="1. Presets, palettes and themes"
                description="Pick the preset, the palette and the background the beam is tuned for. Switching it off fades the beam out; the beam reports the end of each fade. Mono always renders static colors."
            >
                <mosaik-segment appDemoControls aria-label="Preset">
                    @for (option of presets; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="preset() === option.value"
                            (checked)="preset.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Palette">
                    @for (option of palettes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="palette() === option.value"
                            (checked)="palette.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Theme">
                    @for (option of themes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="theme() === option.value"
                            (checked)="theme.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Active" [isChecked]="active()" (checked)="active.set(true)" (unchecked)="active.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Static colors"
                    [isChecked]="staticColors()"
                    (checked)="staticColors.set(true)"
                    (unchecked)="staticColors.set(false)"
                />
                <div class="flex min-w-0 justify-center p-8">
                    <ngp-ai-beam
                        [preset]="preset()"
                        [palette]="palette()"
                        [theme]="theme()"
                        [active]="active()"
                        [staticColors]="staticColors()"
                        (activated)="onBeamActivated()"
                        (deactivated)="onBeamDeactivated()"
                    >
                        <mosaik-card
                            class="w-full max-w-sm"
                            header="Release summary"
                            subHeader="Drafted from 14 merged changes"
                            content="The spring release adds offline drafts, faster search and a calmer notification center."
                        />
                    </ngp-ai-beam>
                </div>
                <mosaik-text [text]="beamFeedback()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Intensity"
                description="Strength fades the whole beam, the hue range widens the color drift. With preset defaults switched off, the remaining sliders override duration, brightness, saturation, the three layer opacities and the corner radius."
            >
                <mosaik-segment appDemoControls aria-label="Preset">
                    @for (option of presets; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="intensityPreset() === option.value"
                            (checked)="intensityPreset.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Preset defaults"
                    [isChecked]="presetDefaults()"
                    (checked)="presetDefaults.set(true)"
                    (unchecked)="presetDefaults.set(false)"
                />
                <div class="grid min-w-0 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
                    <mosaik-slider
                        label="Strength"
                        [min]="0"
                        [max]="1"
                        [step]="0.05"
                        [value]="strength()"
                        (rangeValueChanged)="strength.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Hue range"
                        [min]="0"
                        [max]="360"
                        [step]="5"
                        [value]="hueRange()"
                        (rangeValueChanged)="hueRange.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Duration"
                        [min]="0.5"
                        [max]="8"
                        [step]="0.5"
                        [disabled]="presetDefaults()"
                        [value]="duration()"
                        (rangeValueChanged)="duration.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Brightness"
                        [min]="0"
                        [max]="3"
                        [step]="0.1"
                        [disabled]="presetDefaults()"
                        [value]="brightness()"
                        (rangeValueChanged)="brightness.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Saturation"
                        [min]="0"
                        [max]="3"
                        [step]="0.1"
                        [disabled]="presetDefaults()"
                        [value]="saturation()"
                        (rangeValueChanged)="saturation.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Stroke opacity"
                        [min]="0"
                        [max]="2"
                        [step]="0.1"
                        [disabled]="presetDefaults()"
                        [value]="strokeOpacity()"
                        (rangeValueChanged)="strokeOpacity.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Inner opacity"
                        [min]="0"
                        [max]="2"
                        [step]="0.1"
                        [disabled]="presetDefaults()"
                        [value]="innerOpacity()"
                        (rangeValueChanged)="innerOpacity.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Bloom opacity"
                        [min]="0"
                        [max]="2"
                        [step]="0.1"
                        [disabled]="presetDefaults()"
                        [value]="bloomOpacity()"
                        (rangeValueChanged)="bloomOpacity.set($event.newValue)"
                    />
                    <mosaik-slider
                        label="Corner radius"
                        [min]="0"
                        [max]="48"
                        [step]="2"
                        [disabled]="presetDefaults()"
                        [value]="borderRadius()"
                        (rangeValueChanged)="borderRadius.set($event.newValue)"
                    />
                </div>
                <div class="flex min-w-0 justify-center p-8">
                    <ngp-ai-beam
                        [preset]="intensityPreset()"
                        [strength]="strength()"
                        [hueRange]="hueRange()"
                        [duration]="presetDefaults() ? null : duration()"
                        [brightness]="presetDefaults() ? null : brightness()"
                        [saturation]="presetDefaults() ? null : saturation()"
                        [strokeOpacity]="presetDefaults() ? null : strokeOpacity()"
                        [innerOpacity]="presetDefaults() ? null : innerOpacity()"
                        [bloomOpacity]="presetDefaults() ? null : bloomOpacity()"
                        [borderRadius]="presetDefaults() ? null : borderRadius()"
                        theme="auto"
                    >
                        <mosaik-card
                            class="w-full max-w-sm"
                            header="Meeting notes"
                            subHeader="Generated from the recording"
                            content="Grace Hopper owns the migration plan; Alan Turing reviews the search changes by Friday."
                        />
                    </ngp-ai-beam>
                </div>
                <mosaik-text [text]="intensitySummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="3. Structural shorthand"
                description="The shorthand wraps a single element without an extra wrapper in the template. Generate runs a simulated request; both beams follow it, and the card reports the end of each fade through the shorthand's outputs."
            >
                <mosaik-button
                    appDemoControls
                    label="Generate summary"
                    icon="sparkle"
                    variant="highlight"
                    appearance="solid"
                    [isBusy]="generating()"
                    [disabled]="generating()"
                    (click)="generate()"
                />
                <mosaik-segment appDemoControls aria-label="Shorthand preset">
                    @for (option of presets; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="shorthandPreset() === option.value"
                            (checked)="shorthandPreset.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <div class="flex min-w-0 flex-col items-center gap-6 p-8">
                    <ng-template
                        [ngpAiBeam]="shorthandPreset()"
                        ngpAiBeamPalette="ocean"
                        ngpAiBeamTheme="auto"
                        [ngpAiBeamActive]="generating()"
                        (ngpAiBeamActivated)="shorthandEvents.set('ngpAiBeamActivated reported: the beam is fully visible.')"
                        (ngpAiBeamDeactivated)="shorthandEvents.set('ngpAiBeamDeactivated reported: the beam has faded out.')"
                    >
                        <mosaik-card class="w-full max-w-sm" header="Weekly digest" [content]="digest()" />
                    </ng-template>
                    <mosaik-chip *ngpAiBeam="'sm'; palette: 'sunset'; theme: 'auto'; active: generating()" label="AI suggestion" icon="sparkles" />
                </div>
                <mosaik-text [text]="shorthandEvents()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="4. AI marker"
                description="ngpAi marks a control whose value an AI filled in: it applies a variant, keeps a border color on inputs without focus and can pulse. Switching the presentation off hands every attribute and style back to the control."
            >
                <mosaik-toggle-switch appDemoControls label="Marker" [isChecked]="marker()" (checked)="marker.set(true)" (unchecked)="marker.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="AI filled"
                    [isChecked]="aiFilled()"
                    (checked)="aiFilled.set(true)"
                    (unchecked)="aiFilled.set(false)"
                />
                <mosaik-segment appDemoControls aria-label="Variant">
                    @for (option of markerVariants; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="markerVariant() === option.value"
                            (checked)="markerVariant.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Border color">
                    @for (option of borderColors; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="borderColor() === option.value"
                            (checked)="borderColor.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Attention">
                    @for (option of attentions; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="attention() === option.value"
                            (checked)="attention.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                    <mosaik-textbox
                        label="Project title"
                        value="Spring release"
                        [ngpAi]="marker()"
                        [ngpAiEnabled]="aiFilled()"
                        [ngpAiVariant]="markerVariant()"
                        [ngpAiBorderColor]="borderColor()"
                        [ngpAiAttention]="attention()"
                    />
                    <mosaik-select
                        label="Owner"
                        value="ada"
                        [ngpAi]="marker()"
                        [ngpAiEnabled]="aiFilled()"
                        [ngpAiVariant]="markerVariant()"
                        [ngpAiBorderColor]="borderColor()"
                        [ngpAiAttention]="attention()"
                    >
                        <mosaik-select-item value="ada" label="Ada Lovelace" />
                        <mosaik-select-item value="grace" label="Grace Hopper" />
                        <mosaik-select-item value="alan" label="Alan Turing" />
                    </mosaik-select>
                    <mosaik-button
                        label="Apply suggestion"
                        icon="sparkle"
                        appearance="soft"
                        [ngpAi]="marker()"
                        [ngpAiEnabled]="aiFilled()"
                        [ngpAiVariant]="markerVariant()"
                        [ngpAiAttention]="attention()"
                    />
                    <mosaik-chip
                        label="Suggested by AI"
                        icon="sparkles"
                        appearance="soft"
                        [ngpAi]="marker()"
                        [ngpAiEnabled]="aiFilled()"
                        [ngpAiVariant]="markerVariant()"
                        [ngpAiAttention]="attention()"
                    />
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class AiBeamPageComponent {
    // #region Fields

    /**
     * Ends the pending simulated generation when the page is left.
     */
    private readonly _destroyRef = inject(DestroyRef);

    /**
     * The running simulated generation, if any.
     */
    private _generation: Subscription | null = null;

    /**
     * How often the beam of the first section finished fading in.
     */
    private readonly _activations = signal(0);

    /**
     * How often the beam of the first section finished fading out.
     */
    private readonly _deactivations = signal(0);

    // #endregion

    // #region Ctor

    /**
     * Cancels a running simulated generation when the page is destroyed.
     */
    public constructor() {
        this._destroyRef.onDestroy(() => this._generation?.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * The selectable presets.
     */
    protected readonly presets: ReadonlyArray<{ readonly value: AiBeamPreset; readonly label: string }> = [
        { value: 'sm', label: 'Small' },
        { value: 'md', label: 'Medium' },
        { value: 'line', label: 'Line' },
        { value: 'pulse-inner', label: 'Pulse inner' },
        { value: 'pulse-outside', label: 'Pulse outside' },
    ];

    /**
     * The selectable palettes.
     */
    protected readonly palettes: ReadonlyArray<{ readonly value: AiBeamPalette; readonly label: string }> = [
        { value: 'colorful', label: 'Colorful' },
        { value: 'mono', label: 'Mono' },
        { value: 'ocean', label: 'Ocean' },
        { value: 'sunset', label: 'Sunset' },
    ];

    /**
     * The selectable background themes.
     */
    protected readonly themes: ReadonlyArray<{ readonly value: AiBeamTheme; readonly label: string }> = [
        { value: 'auto', label: 'Auto' },
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
    ];

    /**
     * The selectable marker variants.
     */
    protected readonly markerVariants: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
        { value: 'highlight', label: 'Highlight' },
        { value: 'primary', label: 'Primary' },
        { value: 'info', label: 'Info' },
        { value: 'success', label: 'Success' },
    ];

    /**
     * The selectable input border colors of the marker.
     */
    protected readonly borderColors: ReadonlyArray<{ readonly value: string; readonly label: string }> = [
        { value: 'var(--mosaik-color-highlight-500)', label: 'Highlight border' },
        { value: 'var(--mosaik-color-info-500)', label: 'Info border' },
        { value: 'var(--mosaik-color-success-500)', label: 'Success border' },
    ];

    /**
     * The selectable attention treatments of the marker.
     */
    protected readonly attentions: ReadonlyArray<{ readonly value: AiAttention; readonly label: string }> = [
        { value: 'none', label: 'No attention' },
        { value: 'pulse', label: 'Pulse' },
    ];

    /**
     * The preset of the first section.
     */
    protected readonly preset = signal<AiBeamPreset>('md');

    /**
     * The palette of the first section.
     */
    protected readonly palette = signal<AiBeamPalette>('colorful');

    /**
     * The background theme of the first section.
     */
    protected readonly theme = signal<AiBeamTheme>('auto');

    /**
     * Whether the beam of the first section is shown.
     */
    protected readonly active = signal(true);

    /**
     * Whether the beam of the first section holds its colors still.
     */
    protected readonly staticColors = signal(false);

    /**
     * Describes the fade events the beam of the first section reported.
     */
    protected readonly beamFeedback = computed(
        () => `activated reported ${this._activations()} time(s), deactivated reported ${this._deactivations()} time(s). Toggle Active to fade the beam.`,
    );

    /**
     * The preset of the second section.
     */
    protected readonly intensityPreset = signal<AiBeamPreset>('pulse-outside');

    /**
     * Whether the second section keeps the preset defaults of the overridable inputs.
     */
    protected readonly presetDefaults = signal(true);

    /**
     * The overall strength of the second section, from zero to one.
     */
    protected readonly strength = signal(1);

    /**
     * The hue drift of the second section in degrees.
     */
    protected readonly hueRange = signal(30);

    /**
     * The animation duration of the second section in seconds.
     */
    protected readonly duration = signal(2);

    /**
     * The brightness override of the second section.
     */
    protected readonly brightness = signal(1);

    /**
     * The saturation override of the second section.
     */
    protected readonly saturation = signal(1);

    /**
     * The stroke opacity override of the second section.
     */
    protected readonly strokeOpacity = signal(1);

    /**
     * The inner glow opacity override of the second section.
     */
    protected readonly innerOpacity = signal(1);

    /**
     * The bloom opacity override of the second section.
     */
    protected readonly bloomOpacity = signal(1);

    /**
     * The corner radius override of the second section in pixels.
     */
    protected readonly borderRadius = signal(16);

    /**
     * Describes the inputs the beam of the second section receives.
     */
    protected readonly intensitySummary = computed(() => {
        const base = `Strength ${this.strength().toFixed(2)}, hue range ${this.hueRange()}°`;
        return this.presetDefaults()
            ? `${base}; every other input uses the preset default.`
            : `${base}; duration ${this.duration()} s, brightness ${this.brightness().toFixed(1)}, saturation ${this.saturation().toFixed(1)}, ` +
                  `stroke ${this.strokeOpacity().toFixed(1)}, inner ${this.innerOpacity().toFixed(1)}, bloom ${this.bloomOpacity().toFixed(1)}, radius ${this.borderRadius()} px.`;
    });

    /**
     * The preset of the shorthand card in the third section.
     */
    protected readonly shorthandPreset = signal<AiBeamPreset>('pulse-outside');

    /**
     * Whether the simulated generation of the third section is running.
     */
    protected readonly generating = signal(false);

    /**
     * How many simulated generations completed.
     */
    protected readonly generations = signal(0);

    /**
     * The card text of the third section.
     */
    protected readonly digest = computed(() =>
        this.generating()
            ? 'Writing the digest …'
            : this.generations() === 0
              ? 'Press Generate summary to draft this week’s digest.'
              : `Digest #${this.generations()}: three releases shipped, two reviews are waiting for Katherine Johnson.`,
    );

    /**
     * The last fade event the shorthand reported.
     */
    protected readonly shorthandEvents = signal('The shorthand has not reported a fade yet.');

    /**
     * Whether the `ngpAi` marker is on the controls of the fourth section.
     */
    protected readonly marker = signal(true);

    /**
     * Whether the values of the fourth section count as AI filled.
     */
    protected readonly aiFilled = signal(true);

    /**
     * The variant the marker applies.
     */
    protected readonly markerVariant = signal<Variant>('highlight');

    /**
     * The input border color the marker applies.
     */
    protected readonly borderColor = signal('var(--mosaik-color-highlight-500)');

    /**
     * The attention treatment the marker applies.
     */
    protected readonly attention = signal<AiAttention>('none');

    // #endregion

    // #region Methods

    /**
     * Counts a completed fade-in of the first section's beam.
     */
    protected onBeamActivated(): void {
        this._activations.update((count) => count + 1);
    }

    /**
     * Counts a completed fade-out of the first section's beam.
     */
    protected onBeamDeactivated(): void {
        this._deactivations.update((count) => count + 1);
    }

    /**
     * Runs one simulated generation of the third section.
     */
    protected generate(): void {
        this._generation?.unsubscribe();
        this.generating.set(true);
        this._generation = timer(GENERATION_IN_MILLISECONDS).subscribe(() => {
            this.generations.update((count) => count + 1);
            this.generating.set(false);
        });
    }

    // #endregion
}
