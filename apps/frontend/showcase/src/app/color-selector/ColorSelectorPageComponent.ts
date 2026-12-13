// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { IColorPalette } from '@pixel-brewery/mosaik-elements';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ColorSwatchComponent } from '@pixel-brewery/mosaik-elements-angular/components/color-swatch';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ColorPickerButtonComponent, ColorSelectorComponent, EyeDropperDirective, type IEyeDropperError } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { BRAND_PALETTE } from './BRAND_PALETTE';
import type { IThemeSettings } from './IThemeSettings';

// #endregion

const CUSTOM_COLOR = '#FF6F61';
const DEFAULT_ACCENT = '#3B82F6';
const FALLBACK_COLOR = '#2563EB';

/**
 * The color building blocks, one section per use case:
 *
 * - `ngp-color-selector` with its palettes, the eye dropper action and the disabled and read-only states;
 * - the selector bound to a Signal Forms field;
 * - `ngp-color-picker-button` with both trigger spectra;
 * - `ngpEyeDropper` on a plain button with every outcome it reports.
 */
@Component({
    selector: 'app-color-selector-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        ColorPickerButtonComponent,
        ColorSelectorComponent,
        ColorSwatchComponent,
        DemoPageComponent,
        DemoSectionComponent,
        EyeDropperDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Color selector"
            description="Choosing a color from a palette, from Mosaik's color editor or from anywhere on the screen. Picking from the screen needs the EyeDropper API, which only some desktop browsers offer."
        >
            <app-demo-section
                heading="1. Palette, eye dropper and states"
                description="Click a swatch to select it. A value outside the palette is marked below the eye dropper action; Set a custom color shows that marker."
            >
                <mosaik-segment appDemoControls aria-label="Palette">
                    @for (option of palettes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="paletteKind() === option.value"
                            (checked)="paletteKind.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="disabled()"
                    (checked)="disabled.set(true)"
                    (unchecked)="disabled.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Read-only"
                    [isChecked]="readonly()"
                    (checked)="readonly.set(true)"
                    (unchecked)="readonly.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Eye dropper"
                    [isChecked]="showEyeDropper()"
                    (checked)="showEyeDropper.set(true)"
                    (unchecked)="showEyeDropper.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Hue wheel icon"
                    [isChecked]="hueWheel()"
                    (checked)="hueWheel.set(true)"
                    (unchecked)="hueWheel.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Label and hint"
                    [isChecked]="labelled()"
                    (checked)="labelled.set(true)"
                    (unchecked)="labelled.set(false)"
                />
                <mosaik-button appDemoControls label="Set a custom color" appearance="outline" (click)="selectedColor.set(customColor)" />
                <mosaik-button appDemoControls label="Clear" appearance="plain" (click)="selectedColor.set(null)" />
                <ngp-color-selector
                    class="max-w-md"
                    eyeDropperLabel="Pick a color from the screen"
                    [(value)]="selectedColor"
                    [colorPalette]="palette()"
                    [disabled]="disabled()"
                    [readonly]="readonly()"
                    [showEyeDropper]="showEyeDropper()"
                    [eyeDropperIcon]="hueWheel() ? 'hue-wheel' : 'eye-dropper'"
                    [label]="labelled() ? 'Label color' : ''"
                    [hint]="labelled() ? 'The color marks every issue with this label.' : ''"
                    (colorSelected)="lastSelected.set($event.color)"
                />
                <div class="flex min-w-0 items-center gap-3">
                    <mosaik-color-swatch [value]="selectedColor() ?? ''" />
                    <mosaik-text [text]="selectionReport()" [readonly]="true" [wrap]="true" />
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Signal Forms field"
                description="Bound through formField, the selector writes the chosen color into the field and follows a value the form sets."
            >
                <mosaik-button appDemoControls label="Reset the field" appearance="outline" (click)="resetAccent()" />
                <ngp-color-selector class="max-w-md" label="Accent color" [showEyeDropper]="false" [formField]="themeForm.accent" />
                <mosaik-text [text]="'Field value: ' + themeForm.accent().value()" [readonly]="true" />
            </app-demo-section>

            <app-demo-section
                heading="3. Color picker button"
                description="Opens Mosaik's color editor and reports an opaque six-digit color. The theme spectrum uses the theme colors on the trigger, the hue wheel the full spectrum."
            >
                <mosaik-segment appDemoControls aria-label="Trigger spectrum">
                    @for (option of spectra; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="spectrum() === option.value"
                            (checked)="spectrum.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Show inputs"
                    [isChecked]="showInputs()"
                    (checked)="showInputs.set(true)"
                    (unchecked)="showInputs.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="pickerDisabled()"
                    (checked)="pickerDisabled.set(true)"
                    (unchecked)="pickerDisabled.set(false)"
                />
                <mosaik-button appDemoControls label="Clear" appearance="plain" (click)="pickedColor.set(null)" />
                <div class="flex min-w-0 items-center gap-3">
                    <ngp-color-picker-button
                        label="Choose custom color"
                        [value]="pickedColor()"
                        [fallbackColor]="fallbackColor"
                        [spectrum]="spectrum()"
                        [showInputs]="showInputs()"
                        [disabled]="pickerDisabled()"
                        (colorChange)="pickedColor.set($event)"
                    />
                    <mosaik-color-swatch [value]="pickedColor() ?? ''" />
                    <mosaik-text [text]="pickerReport()" [readonly]="true" [wrap]="true" />
                </div>
            </app-demo-section>

            <app-demo-section
                heading="4. Eye dropper on any button"
                description="ngpEyeDropper opens the browser's color picker for the screen. It reports the color, a cancel, a missing browser capability or a refusal."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="dropperDisabled()"
                    (checked)="dropperDisabled.set(true)"
                    (unchecked)="dropperDisabled.set(false)"
                />
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button
                        #dropper="eyeDropper"
                        ngpEyeDropper
                        label="Pick from the screen"
                        icon="eye-dropper"
                        [disabled]="dropperDisabled()"
                        (colorChange)="onDropperColor($event.color)"
                        (canceled)="dropperReport.set('canceled reported: the person closed the picker without a color.')"
                        (unsupported)="unsupportedCount.update(increment)"
                        (failed)="onDropperFailed($event)"
                    />
                    <mosaik-color-swatch [value]="droppedColor() ?? ''" />
                </div>
                <mosaik-text
                    [text]="
                        dropper.isSupported()
                            ? 'This browser supports the EyeDropper API.'
                            : 'This browser has no EyeDropper API: a click reports unsupported and failed.'
                    "
                    [readonly]="true"
                    [wrap]="true"
                />
                <mosaik-text [text]="dropper.isOpen() ? 'The picker is open.' : dropperReport()" [readonly]="true" [wrap]="true" />
                <mosaik-text [text]="'unsupported reported ' + unsupportedCount() + ' times.'" [readonly]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ColorSelectorPageComponent {
    // #region Fields

    private readonly _themeModel = signal<IThemeSettings>({ accent: DEFAULT_ACCENT });

    // #endregion

    // #region Properties

    /**
     * The selectable palettes of the first section.
     */
    protected readonly palettes: ReadonlyArray<{ readonly value: 'default' | 'brand'; readonly label: string }> = [
        { value: 'default', label: 'Default palette' },
        { value: 'brand', label: 'Brand palette' },
    ];

    /**
     * The selectable trigger spectra of the color picker button.
     */
    protected readonly spectra: ReadonlyArray<{ readonly value: 'theme' | 'hue-wheel'; readonly label: string }> = [
        { value: 'theme', label: 'Theme' },
        { value: 'hue-wheel', label: 'Hue wheel' },
    ];

    /**
     * A color outside both palettes.
     */
    protected readonly customColor = CUSTOM_COLOR;

    /**
     * The color the editor of the color picker button starts from without a value.
     */
    protected readonly fallbackColor = FALLBACK_COLOR;

    /**
     * Which palette the first section offers.
     */
    protected readonly paletteKind = signal<'default' | 'brand'>('default');

    /**
     * Whether the selector of the first section is disabled.
     */
    protected readonly disabled = signal(false);

    /**
     * Whether the selector of the first section is read-only.
     */
    protected readonly readonly = signal(false);

    /**
     * Whether the selector of the first section offers the eye dropper action.
     */
    protected readonly showEyeDropper = signal(true);

    /**
     * Whether the eye dropper action shows a hue wheel instead of its icon.
     */
    protected readonly hueWheel = signal(false);

    /**
     * Whether the selector of the first section shows its label and hint.
     */
    protected readonly labelled = signal(true);

    /**
     * The color selected in the first section.
     */
    protected readonly selectedColor = signal<string | null>(null);

    /**
     * The color `colorSelected` reported last.
     */
    protected readonly lastSelected = signal<string | undefined>(undefined);

    /**
     * The palette passed to the selector of the first section.
     */
    protected readonly palette = computed(() => (this.paletteKind() === 'brand' ? BRAND_PALETTE : IColorPalette.TAILWIND_PALETTE.colors));

    /**
     * Describes the value and the last selection of the first section.
     */
    protected readonly selectionReport = computed(() => {
        const value = this.selectedColor();
        const selected = this.lastSelected();
        const valueText = value ? `Value ${value}.` : 'No color selected.';
        return selected ? `${valueText} colorSelected reported ${selected}.` : `${valueText} colorSelected has not reported a color yet.`;
    });

    /**
     * The Signal Forms tree of the second section.
     */
    protected readonly themeForm = form(this._themeModel);

    /**
     * Which spectrum the trigger of the color picker button shows.
     */
    protected readonly spectrum = signal<'theme' | 'hue-wheel'>('theme');

    /**
     * Whether the color editor shows fields for typing color values.
     */
    protected readonly showInputs = signal(true);

    /**
     * Whether the color picker button is disabled.
     */
    protected readonly pickerDisabled = signal(false);

    /**
     * The color the color picker button reported last.
     */
    protected readonly pickedColor = signal<string | null>(null);

    /**
     * Describes the color the color picker button reported last.
     */
    protected readonly pickerReport = computed(() => {
        const color = this.pickedColor();
        return color ? `colorChange reported ${color}.` : 'Open the editor and choose a color.';
    });

    /**
     * Whether the eye dropper button is disabled.
     */
    protected readonly dropperDisabled = signal(false);

    /**
     * The color the eye dropper reported last.
     */
    protected readonly droppedColor = signal<string | null>(null);

    /**
     * Describes the outcome the eye dropper reported last.
     */
    protected readonly dropperReport = signal('Click the button to pick a color from the screen.');

    /**
     * How often the eye dropper reported a missing browser capability.
     */
    protected readonly unsupportedCount = signal(0);

    /**
     * Adds one to a count.
     */
    protected readonly increment = (count: number): number => count + 1;

    // #endregion

    // #region Methods

    /**
     * Sets the field of the second section back to its sample color.
     */
    protected resetAccent(): void {
        this._themeModel.set({ accent: DEFAULT_ACCENT });
    }

    /**
     * Shows the color the eye dropper reported.
     */
    protected onDropperColor(color: string): void {
        this.droppedColor.set(color);
        this.dropperReport.set(`colorChange reported ${color}.`);
    }

    /**
     * Shows why the eye dropper failed.
     */
    protected onDropperFailed(error: IEyeDropperError): void {
        this.dropperReport.set(`failed reported the reason "${error.reason}".`);
    }

    // #endregion
}
