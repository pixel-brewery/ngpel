// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { form, type FieldTree } from '@angular/forms/signals';
import { IColorPalette } from '@pixel-brewery/mosaik-elements';
import type { IEyeDropperError } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { BRAND_PALETTE } from './BRAND_PALETTE';
import type { IThemeSettings } from './IThemeSettings';

// #endregion

const CUSTOM_COLOR = '#FF6F61';
const DEFAULT_ACCENT = '#3B82F6';
const FALLBACK_COLOR = '#2563EB';

type PaletteKind = 'default' | 'brand';
type Spectrum = 'theme' | 'hue-wheel';

const PALETTES: ReadonlyArray<{ readonly value: PaletteKind; readonly label: string }> = [
    { value: 'default', label: 'Default palette' },
    { value: 'brand', label: 'Brand palette' },
];

const SPECTRA: ReadonlyArray<{ readonly value: Spectrum; readonly label: string }> = [
    { value: 'theme', label: 'Theme' },
    { value: 'hue-wheel', label: 'Hue wheel' },
];

/**
 * The state of the color selector page: the options and values of the selector, the form field, the color picker
 * button and the eye dropper.
 */
@Injectable()
export class ColorSelectorPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _themeModel = signal<IThemeSettings>({ accent: DEFAULT_ACCENT });
    private readonly _themeForm = form(this._themeModel);
    private readonly _paletteKind = signal<PaletteKind>('default');
    private readonly _disabled = signal(false);
    private readonly _readonly = signal(false);
    private readonly _showEyeDropper = signal(true);
    private readonly _hueWheel = signal(false);
    private readonly _labelled = signal(true);
    private readonly _selectedColor = signal<string | null>(null);
    private readonly _lastSelected = signal<string | undefined>(undefined);
    private readonly _spectrum = signal<Spectrum>('theme');
    private readonly _showInputs = signal(true);
    private readonly _pickerDisabled = signal(false);
    private readonly _pickedColor = signal<string | null>(null);
    private readonly _dropperDisabled = signal(false);
    private readonly _droppedColor = signal<string | null>(null);
    private readonly _dropperReport = signal('Click the button to pick a color from the screen.');
    private readonly _unsupportedCount = signal(0);
    private readonly _palette = computed(() => (this._paletteKind() === 'brand' ? BRAND_PALETTE : IColorPalette.TAILWIND_PALETTE.colors));
    private readonly _selectionReport = computed(() => {
        const value = this._selectedColor();
        const selected = this._lastSelected();
        const valueText = value ? `Value ${value}.` : 'No color selected.';
        return selected ? `${valueText} colorSelected reported ${selected}.` : `${valueText} colorSelected has not reported a color yet.`;
    });
    private readonly _pickerReport = computed(() => {
        const color = this._pickedColor();
        return color ? `colorChange reported ${color}.` : 'Open the editor and choose a color.';
    });
    private readonly _selectPaletteCommand = command<PaletteKind>((value) => this._paletteKind.set(value));
    private readonly _setDisabledCommand = command<boolean>((value) => this._disabled.set(value));
    private readonly _setReadonlyCommand = command<boolean>((value) => this._readonly.set(value));
    private readonly _setShowEyeDropperCommand = command<boolean>((value) => this._showEyeDropper.set(value));
    private readonly _setHueWheelCommand = command<boolean>((value) => this._hueWheel.set(value));
    private readonly _setLabelledCommand = command<boolean>((value) => this._labelled.set(value));
    private readonly _setCustomColorCommand = command<void>(() => this._selectedColor.set(CUSTOM_COLOR));
    private readonly _clearSelectedColorCommand = command<void>(() => this._selectedColor.set(null));
    private readonly _changeSelectedColorCommand = command<string | null>((color) => this._selectedColor.set(color));
    private readonly _reportSelectedColorCommand = command<string>((color) => this._lastSelected.set(color));
    private readonly _resetAccentCommand = command<void>(() => this._themeModel.set({ accent: DEFAULT_ACCENT }));
    private readonly _selectSpectrumCommand = command<Spectrum>((value) => this._spectrum.set(value));
    private readonly _setShowInputsCommand = command<boolean>((value) => this._showInputs.set(value));
    private readonly _setPickerDisabledCommand = command<boolean>((value) => this._pickerDisabled.set(value));
    private readonly _clearPickedColorCommand = command<void>(() => this._pickedColor.set(null));
    private readonly _changePickedColorCommand = command<string | null>((color) => this._pickedColor.set(color));
    private readonly _setDropperDisabledCommand = command<boolean>((value) => this._dropperDisabled.set(value));
    private readonly _dropColorCommand = command<string>((color) => this.onExecuteDropColorCommand(color));
    private readonly _cancelDropperCommand = command<void>(() => this._dropperReport.set('canceled reported: the person closed the picker without a color.'));
    private readonly _reportUnsupportedCommand = command<void>(() => this._unsupportedCount.update((count) => count + 1));
    private readonly _reportDropperFailureCommand = command<IEyeDropperError>((error) =>
        this._dropperReport.set(`failed reported the reason "${error.reason}".`),
    );

    // #endregion

    // #region Properties

    /**
     * The selectable palettes of the first section.
     */
    public get palettes(): ReadonlyArray<{ readonly value: PaletteKind; readonly label: string }> {
        return PALETTES;
    }

    /**
     * The selectable trigger spectra of the color picker button.
     */
    public get spectra(): ReadonlyArray<{ readonly value: Spectrum; readonly label: string }> {
        return SPECTRA;
    }

    /**
     * The color the editor of the color picker button starts from without a value.
     */
    public get fallbackColor(): string {
        return FALLBACK_COLOR;
    }

    /**
     * Which palette the first section offers.
     */
    public get paletteKind(): Signal<PaletteKind> {
        return this._paletteKind.asReadonly();
    }

    /**
     * Whether the selector of the first section is disabled.
     */
    public get disabled(): Signal<boolean> {
        return this._disabled.asReadonly();
    }

    /**
     * Whether the selector of the first section is read-only.
     */
    public get readonly(): Signal<boolean> {
        return this._readonly.asReadonly();
    }

    /**
     * Whether the selector of the first section offers the eye dropper action.
     */
    public get showEyeDropper(): Signal<boolean> {
        return this._showEyeDropper.asReadonly();
    }

    /**
     * Whether the eye dropper action shows a hue wheel instead of its icon.
     */
    public get hueWheel(): Signal<boolean> {
        return this._hueWheel.asReadonly();
    }

    /**
     * Whether the selector of the first section shows its label and hint.
     */
    public get labelled(): Signal<boolean> {
        return this._labelled.asReadonly();
    }

    /**
     * The color selected in the first section.
     */
    public get selectedColor(): Signal<string | null> {
        return this._selectedColor.asReadonly();
    }

    /**
     * The palette passed to the selector of the first section.
     */
    public get palette(): Signal<ReadonlyArray<string>> {
        return this._palette;
    }

    /**
     * Describes the value and the last selection of the first section.
     */
    public get selectionReport(): Signal<string> {
        return this._selectionReport;
    }

    /**
     * The Signal Forms tree of the second section.
     */
    public get themeForm(): FieldTree<IThemeSettings> {
        return this._themeForm;
    }

    /**
     * Which spectrum the trigger of the color picker button shows.
     */
    public get spectrum(): Signal<Spectrum> {
        return this._spectrum.asReadonly();
    }

    /**
     * Whether the color editor shows fields for typing color values.
     */
    public get showInputs(): Signal<boolean> {
        return this._showInputs.asReadonly();
    }

    /**
     * Whether the color picker button is disabled.
     */
    public get pickerDisabled(): Signal<boolean> {
        return this._pickerDisabled.asReadonly();
    }

    /**
     * The color the color picker button reported last.
     */
    public get pickedColor(): Signal<string | null> {
        return this._pickedColor.asReadonly();
    }

    /**
     * Describes the color the color picker button reported last.
     */
    public get pickerReport(): Signal<string> {
        return this._pickerReport;
    }

    /**
     * Whether the eye dropper button is disabled.
     */
    public get dropperDisabled(): Signal<boolean> {
        return this._dropperDisabled.asReadonly();
    }

    /**
     * The color the eye dropper reported last.
     */
    public get droppedColor(): Signal<string | null> {
        return this._droppedColor.asReadonly();
    }

    /**
     * Describes the outcome the eye dropper reported last.
     */
    public get dropperReport(): Signal<string> {
        return this._dropperReport.asReadonly();
    }

    /**
     * How often the eye dropper reported a missing browser capability.
     */
    public get unsupportedCount(): Signal<number> {
        return this._unsupportedCount.asReadonly();
    }

    /**
     * Chooses the palette of the first section.
     */
    public get selectPaletteCommand(): Command<PaletteKind> {
        return this._selectPaletteCommand;
    }

    /**
     * Disables or enables the selector of the first section.
     */
    public get setDisabledCommand(): Command<boolean> {
        return this._setDisabledCommand;
    }

    /**
     * Makes the selector of the first section read-only or editable.
     */
    public get setReadonlyCommand(): Command<boolean> {
        return this._setReadonlyCommand;
    }

    /**
     * Shows or hides the eye dropper action of the first section.
     */
    public get setShowEyeDropperCommand(): Command<boolean> {
        return this._setShowEyeDropperCommand;
    }

    /**
     * Shows a hue wheel or the icon on the eye dropper action.
     */
    public get setHueWheelCommand(): Command<boolean> {
        return this._setHueWheelCommand;
    }

    /**
     * Shows or hides the label and hint of the first section.
     */
    public get setLabelledCommand(): Command<boolean> {
        return this._setLabelledCommand;
    }

    /**
     * Selects a color outside both palettes.
     */
    public get setCustomColorCommand(): Command<void> {
        return this._setCustomColorCommand;
    }

    /**
     * Clears the color of the first section.
     */
    public get clearSelectedColorCommand(): Command<void> {
        return this._clearSelectedColorCommand;
    }

    /**
     * Keeps the value the selector of the first section changed to.
     */
    public get changeSelectedColorCommand(): Command<string | null> {
        return this._changeSelectedColorCommand;
    }

    /**
     * Keeps the color `colorSelected` reported.
     */
    public get reportSelectedColorCommand(): Command<string> {
        return this._reportSelectedColorCommand;
    }

    /**
     * Sets the field of the second section back to its sample color.
     */
    public get resetAccentCommand(): Command<void> {
        return this._resetAccentCommand;
    }

    /**
     * Chooses the trigger spectrum of the color picker button.
     */
    public get selectSpectrumCommand(): Command<Spectrum> {
        return this._selectSpectrumCommand;
    }

    /**
     * Shows or hides the fields for typing color values.
     */
    public get setShowInputsCommand(): Command<boolean> {
        return this._setShowInputsCommand;
    }

    /**
     * Disables or enables the color picker button.
     */
    public get setPickerDisabledCommand(): Command<boolean> {
        return this._setPickerDisabledCommand;
    }

    /**
     * Clears the color of the color picker button.
     */
    public get clearPickedColorCommand(): Command<void> {
        return this._clearPickedColorCommand;
    }

    /**
     * Keeps the color the color picker button reported.
     */
    public get changePickedColorCommand(): Command<string | null> {
        return this._changePickedColorCommand;
    }

    /**
     * Disables or enables the eye dropper button.
     */
    public get setDropperDisabledCommand(): Command<boolean> {
        return this._setDropperDisabledCommand;
    }

    /**
     * Shows the color the eye dropper reported.
     */
    public get dropColorCommand(): Command<string> {
        return this._dropColorCommand;
    }

    /**
     * Reports that the person closed the eye dropper without a color.
     */
    public get cancelDropperCommand(): Command<void> {
        return this._cancelDropperCommand;
    }

    /**
     * Counts a missing browser capability.
     */
    public get reportUnsupportedCommand(): Command<void> {
        return this._reportUnsupportedCommand;
    }

    /**
     * Shows why the eye dropper failed.
     */
    public get reportDropperFailureCommand(): Command<IEyeDropperError> {
        return this._reportDropperFailureCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteDropColorCommand(color: string): void {
        this._droppedColor.set(color);
        this._dropperReport.set(`colorChange reported ${color}.`);
    }

    // #endregion
}
