// #region Imports

import { computed, DestroyRef, inject, Injectable, signal, type Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { IImagePreviewConfig, ImagePreviewRef } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { interval, take, takeUntil, timer } from 'rxjs';
import { GALLERY_IMAGES } from './GALLERY_IMAGES';
import { ImagePreviewOverlays } from './ImagePreviewOverlays';
import type { ISampleImage } from './ISampleImage';
import { PORTRAIT_IMAGES } from './PORTRAIT_IMAGES';

// #endregion

type AvatarSize = 'small' | 'medium' | 'large' | 'giant';

const STEP_INTERVAL_IN_MILLISECONDS = 1500;
const AUTO_CLOSE_IN_MILLISECONDS = 3000;
const ZOOM_OPTIONS: ReadonlyArray<number> = [1, 2];
const ROTATION_OPTIONS: ReadonlyArray<number> = [0, 90, 180];
const AVATAR_SIZES: ReadonlyArray<AvatarSize> = ['small', 'medium', 'large', 'giant'];
const REVERSED_SOURCES: ReadonlyArray<string> = [...GALLERY_IMAGES].reverse().map((image) => image.src);

/**
 * The state of the image preview page: the viewer options, the avatar size, the gallery collection and what the
 * references the service returned reported.
 */
@Injectable()
export class ImagePreviewPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _destroyRef = inject(DestroyRef);
    private readonly _overlays = inject(ImagePreviewOverlays);
    private readonly _lastReference = signal('No preview opened through the service yet.');
    private readonly _previewDisabled = signal(false);
    private readonly _keyboard = signal(true);
    private readonly _backdropClosable = signal(true);
    private readonly _zoom = signal(1);
    private readonly _rotation = signal(0);
    private readonly _avatarSize = signal<AvatarSize>('large');
    private readonly _replaceCollection = signal(false);
    private readonly _config = computed<IImagePreviewConfig>(() => ({
        backdropClosable: this._backdropClosable(),
        keyboard: this._keyboard(),
        maxZoom: 4,
        minZoom: 1,
        rotation: this._rotation(),
        zoom: this._zoom(),
        zoomStep: 0.5,
    }));
    private readonly _configSummary = computed(() => {
        const config = this._config();
        return this._previewDisabled()
            ? 'previewDisabled is set: clicks on the picture do nothing; Open from code is ignored as well.'
            : `config: zoom ${config.zoom}×, rotation ${config.rotation}°, keyboard ${config.keyboard ? 'on' : 'off'}, backdrop closes ${config.backdropClosable ? 'yes' : 'no'}.`;
    });
    private readonly _groupSummary = computed(() =>
        this._replaceCollection()
            ? 'The group opens the given collection in reverse order, at the index of the clicked picture.'
            : 'The group reads source, alternative text and size from each descendant mosaik-image.',
    );
    private readonly _setPreviewDisabledCommand = command<boolean>((disabled) => this._previewDisabled.set(disabled));
    private readonly _setKeyboardCommand = command<boolean>((keyboard) => this._keyboard.set(keyboard));
    private readonly _setBackdropClosableCommand = command<boolean>((closable) => this._backdropClosable.set(closable));
    private readonly _selectZoomCommand = command<number>((zoom) => this._zoom.set(zoom));
    private readonly _selectRotationCommand = command<number>((rotation) => this._rotation.set(rotation));
    private readonly _selectAvatarSizeCommand = command<AvatarSize>((size) => this._avatarSize.set(size));
    private readonly _setReplaceCollectionCommand = command<boolean>((replace) => this._replaceCollection.set(replace));
    private readonly _openAtCommand = command<number>((index) => this.onExecuteOpenAtCommand(index));
    private readonly _openAndStepCommand = command<void>(() => this.onExecuteOpenAndStepCommand());
    private readonly _openAndStepBackCommand = command<void>(() => this.onExecuteOpenAndStepBackCommand());
    private readonly _openAndSelectLastCommand = command<void>(() => this.onExecuteOpenAndSelectLastCommand());
    private readonly _openAndCloseCommand = command<void>(() => this.onExecuteOpenAndCloseCommand());
    private readonly _openDialogCommand = command<boolean>((transparent) => this._overlays.openSurfaceDialog(transparent));

    // #endregion

    // #region Properties

    /**
     * The picture of the first section.
     */
    public get featured(): ISampleImage {
        return GALLERY_IMAGES[0] as ISampleImage;
    }

    /**
     * The picture the initials avatar opens through its preview input.
     */
    public get replacement(): ISampleImage {
        return GALLERY_IMAGES[2] as ISampleImage;
    }

    /**
     * The pictures of the gallery.
     */
    public get gallery(): ReadonlyArray<ISampleImage> {
        return GALLERY_IMAGES;
    }

    /**
     * The profile pictures of the avatar section.
     */
    public get portraits(): ReadonlyArray<ISampleImage> {
        return PORTRAIT_IMAGES;
    }

    /**
     * The selectable initial zoom factors.
     */
    public get zoomOptions(): ReadonlyArray<number> {
        return ZOOM_OPTIONS;
    }

    /**
     * The selectable initial rotations in degrees.
     */
    public get rotationOptions(): ReadonlyArray<number> {
        return ROTATION_OPTIONS;
    }

    /**
     * The selectable avatar sizes.
     */
    public get avatarSizes(): ReadonlyArray<AvatarSize> {
        return AVATAR_SIZES;
    }

    /**
     * Whether the picture of the first section stays closed when clicked.
     */
    public get previewDisabled(): Signal<boolean> {
        return this._previewDisabled.asReadonly();
    }

    /**
     * Whether Escape and the arrow keys control the viewer.
     */
    public get keyboard(): Signal<boolean> {
        return this._keyboard.asReadonly();
    }

    /**
     * Whether a click on the backdrop closes the viewer.
     */
    public get backdropClosable(): Signal<boolean> {
        return this._backdropClosable.asReadonly();
    }

    /**
     * The initial zoom factor of the viewer.
     */
    public get zoom(): Signal<number> {
        return this._zoom.asReadonly();
    }

    /**
     * The initial clockwise rotation of the viewer in degrees.
     */
    public get rotation(): Signal<number> {
        return this._rotation.asReadonly();
    }

    /**
     * The size of the avatars.
     */
    public get avatarSize(): Signal<AvatarSize> {
        return this._avatarSize.asReadonly();
    }

    /**
     * Whether the gallery opens its given collection instead of the descendant pictures.
     */
    public get replaceCollection(): Signal<boolean> {
        return this._replaceCollection.asReadonly();
    }

    /**
     * The viewer options shared by the first, the third and the fourth section.
     */
    public get config(): Signal<IImagePreviewConfig> {
        return this._config;
    }

    /**
     * The gallery sources in reverse order: the collection the gallery opens when it replaces its descendants.
     */
    public get reversedSources(): ReadonlyArray<string> {
        return REVERSED_SOURCES;
    }

    /**
     * Describes the viewer options.
     */
    public get configSummary(): Signal<string> {
        return this._configSummary;
    }

    /**
     * Describes which collection the gallery opens.
     */
    public get groupSummary(): Signal<string> {
        return this._groupSummary;
    }

    /**
     * Describes what the last reference reported.
     */
    public get referenceSummary(): Signal<string> {
        return this._lastReference.asReadonly();
    }

    /**
     * Keeps the picture of the first section from opening, or lets it open.
     */
    public get setPreviewDisabledCommand(): Command<boolean> {
        return this._setPreviewDisabledCommand;
    }

    /**
     * Lets Escape and the arrow keys control the viewer, or not.
     */
    public get setKeyboardCommand(): Command<boolean> {
        return this._setKeyboardCommand;
    }

    /**
     * Lets a click on the backdrop close the viewer, or not.
     */
    public get setBackdropClosableCommand(): Command<boolean> {
        return this._setBackdropClosableCommand;
    }

    /**
     * Chooses the initial zoom factor of the viewer.
     */
    public get selectZoomCommand(): Command<number> {
        return this._selectZoomCommand;
    }

    /**
     * Chooses the initial rotation of the viewer.
     */
    public get selectRotationCommand(): Command<number> {
        return this._selectRotationCommand;
    }

    /**
     * Chooses the size of the avatars.
     */
    public get selectAvatarSizeCommand(): Command<AvatarSize> {
        return this._selectAvatarSizeCommand;
    }

    /**
     * Lets the gallery open its given collection or its descendant pictures.
     */
    public get setReplaceCollectionCommand(): Command<boolean> {
        return this._setReplaceCollectionCommand;
    }

    /**
     * Opens the gallery at one picture.
     */
    public get openAtCommand(): Command<number> {
        return this._openAtCommand;
    }

    /**
     * Opens the gallery and steps forward with `next` until the last picture.
     */
    public get openAndStepCommand(): Command<void> {
        return this._openAndStepCommand;
    }

    /**
     * Opens the gallery at its end and steps back with `previous`.
     */
    public get openAndStepBackCommand(): Command<void> {
        return this._openAndStepBackCommand;
    }

    /**
     * Opens the gallery and jumps to its last picture with `select`.
     */
    public get openAndSelectLastCommand(): Command<void> {
        return this._openAndSelectLastCommand;
    }

    /**
     * Opens the gallery and closes it through the reference after three seconds.
     */
    public get openAndCloseCommand(): Command<void> {
        return this._openAndCloseCommand;
    }

    /**
     * Opens a Mosaik dialog with the image preview surface when the parameter is `true`, else a regular one.
     */
    public get openDialogCommand(): Command<boolean> {
        return this._openDialogCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteOpenAtCommand(index: number): void {
        this.track(this.open(index), `Opened picture ${index + 1} of ${GALLERY_IMAGES.length}.`);
    }

    private onExecuteOpenAndStepCommand(): void {
        const reference = this.open(0);
        this.track(reference, 'Opened picture 1; next() steps forward every 1.5 seconds.');
        interval(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(take(GALLERY_IMAGES.length - 1), takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.next());
    }

    private onExecuteOpenAndStepBackCommand(): void {
        const reference = this.open(GALLERY_IMAGES.length - 1);
        this.track(reference, 'Opened the last picture; previous() steps back every 1.5 seconds.');
        interval(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(take(GALLERY_IMAGES.length - 1), takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.previous());
    }

    private onExecuteOpenAndSelectLastCommand(): void {
        const reference = this.open(0);
        this.track(reference, `Opened picture 1; select(${GALLERY_IMAGES.length - 1}) jumps to the last picture.`);
        timer(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.select(GALLERY_IMAGES.length - 1));
    }

    private onExecuteOpenAndCloseCommand(): void {
        const reference = this.open(0);
        this.track(reference, 'Opened picture 1; close() disposes the viewer after three seconds.');
        timer(AUTO_CLOSE_IN_MILLISECONDS)
            .pipe(takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.close());
    }

    /**
     * Opens the gallery through the service with the shared options.
     */
    private open(index: number): ImagePreviewRef {
        return this._overlays.openGallery(index, this._config());
    }

    /**
     * Reports the opening and, once it happens, the closing of a preview.
     */
    private track(reference: ImagePreviewRef, opened: string): void {
        this._lastReference.set(opened);
        reference.closed.pipe(take(1), takeUntilDestroyed(this._destroyRef)).subscribe(() => this._lastReference.set(`closed reported: ${opened}`));
    }

    // #endregion
}
