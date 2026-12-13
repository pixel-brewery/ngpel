// #region Imports

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DialogService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { AvatarComponent } from '@pixel-brewery/mosaik-elements-angular/components/avatar';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    ImagePreviewDirective,
    ImagePreviewGroupDirective,
    ImagePreviewImagePipe,
    ImagePreviewService,
    type IImagePreviewConfig,
    type ImagePreviewRef,
} from '@pixel-brewery/ngpel-ui';
import { interval, take, takeUntil, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { GALLERY_IMAGES } from './GALLERY_IMAGES';
import type { ISampleImage } from './ISampleImage';
import type { ISurfaceDialogData } from './ISurfaceDialogData';
import { PORTRAIT_IMAGES } from './PORTRAIT_IMAGES';
import { SurfaceDialogContentComponent } from './SurfaceDialogContentComponent';

// #endregion

const STEP_INTERVAL_IN_MILLISECONDS = 1500;
const AUTO_CLOSE_IN_MILLISECONDS = 3000;

/**
 * The image preview family: `ngpImagePreview` on `mosaik-image` and `mosaik-avatar`, `ngpImagePreviewGroup`, the
 * `ngpImagePreviewImage` pipe, the service with its reference and the dialog surface of `ngp-image-preview`, one section per
 * use case:
 *
 * - a single picture with every viewer option;
 * - avatars with their own picture, with a replacement picture and without one;
 * - a gallery that opens as one navigable collection;
 * - the service and the reference it returns (step, select, close and the `closed` notification);
 * - the dialog surface directive in a regular Mosaik dialog.
 */
@Component({
    selector: 'app-image-preview-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AvatarComponent,
        ButtonComponent,
        DemoPageComponent,
        DemoSectionComponent,
        ImageComponent,
        ImagePreviewDirective,
        ImagePreviewGroupDirective,
        ImagePreviewImagePipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [DialogService, ImagePreviewService],
    template: `
        <app-demo-page
            heading="Image preview"
            description="A full-screen viewer for pictures: zoom, rotate, drag, step through a collection and close with Escape or the backdrop. All pictures on this page are generated SVG images, so the page works offline."
        >
            <app-demo-section
                heading="1. Single picture"
                description="Click the picture, or use Open from code, to open ngp-image-preview. The switches and segments form the config of the directive; Preview disabled keeps the picture from opening."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Preview disabled"
                    [isChecked]="previewDisabled()"
                    (checked)="previewDisabled.set(true)"
                    (unchecked)="previewDisabled.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Keyboard"
                    [isChecked]="keyboard()"
                    (checked)="keyboard.set(true)"
                    (unchecked)="keyboard.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Close on backdrop"
                    [isChecked]="backdropClosable()"
                    (checked)="backdropClosable.set(true)"
                    (unchecked)="backdropClosable.set(false)"
                />
                <mosaik-segment appDemoControls aria-label="Initial zoom">
                    @for (option of zoomOptions; track option) {
                        <mosaik-segment-item [label]="option + '×'" [value]="'' + option" [isChecked]="zoom() === option" (checked)="zoom.set(option)" />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Initial rotation">
                    @for (option of rotationOptions; track option) {
                        <mosaik-segment-item
                            [label]="option + '°'"
                            [value]="'' + option"
                            [isChecked]="rotation() === option"
                            (checked)="rotation.set(option)"
                        />
                    }
                </mosaik-segment>
                <div class="flex min-w-0 flex-wrap items-end gap-4">
                    <mosaik-image
                        #single="ngpImagePreview"
                        ngpImagePreview
                        class="w-80 max-w-full"
                        [src]="featured.src"
                        [alt]="featured.alt"
                        [legend]="featured.title"
                        ratio="3/2"
                        fit="cover"
                        [config]="config()"
                        [previewDisabled]="previewDisabled()"
                    />
                    <mosaik-button label="Open from code" icon="zoom-in" appearance="soft" (click)="single.open()" />
                </div>
                <mosaik-text [text]="configSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Avatars"
                description="An avatar with a picture opens that picture. An avatar with initials opens the picture given through the preview input (built with the ngpImagePreviewImage pipe). An avatar without either has nothing to open."
            >
                <mosaik-segment appDemoControls aria-label="Avatar size">
                    @for (option of avatarSizes; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="avatarSize() === option" (checked)="avatarSize.set(option)" />
                    }
                </mosaik-segment>
                <div class="flex min-w-0 flex-wrap items-center gap-6">
                    @for (portrait of portraits; track portrait.id) {
                        <div class="flex flex-col items-center gap-2">
                            <mosaik-avatar ngpImagePreview [src]="portrait.src" [size]="avatarSize()" [attr.aria-label]="portrait.alt" />
                            <mosaik-text [text]="portrait.title" [readonly]="true" />
                        </div>
                    }
                    <div class="flex flex-col items-center gap-2">
                        <mosaik-avatar ngpImagePreview text="KJ" [size]="avatarSize()" [preview]="replacement.src | ngpImagePreviewImage" />
                        <mosaik-text text="Initials, preview input" [readonly]="true" />
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <mosaik-avatar ngpImagePreview text="MH" [size]="avatarSize()" />
                        <mosaik-text text="Initials, no picture" [readonly]="true" />
                    </div>
                </div>
            </app-demo-section>

            <app-demo-section
                heading="3. Gallery"
                description="ngpImagePreviewGroup opens the clicked picture together with its siblings; use the arrows or the arrow keys to step. With Replace the collection the group opens the collection it is given instead of the descendant pictures."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Replace the collection"
                    [isChecked]="replaceCollection()"
                    (checked)="replaceCollection.set(true)"
                    (unchecked)="replaceCollection.set(false)"
                />
                <div
                    class="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5"
                    [ngpImagePreviewGroup]="replaceCollection() ? (reversedSources | ngpImagePreviewImage) : undefined"
                    [config]="config()"
                >
                    @for (image of gallery; track image.id) {
                        <mosaik-image [src]="image.src" [alt]="image.alt" [legend]="image.title" ratio="1/1" fit="cover" />
                    }
                </div>
                <mosaik-text [text]="groupSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="4. Service and reference"
                description="ImagePreviewService opens any collection at any index and returns an ImagePreviewRef. These buttons drive the open viewer through the reference: stepping with next, jumping with select and closing after three seconds."
            >
                <div class="flex min-w-0 flex-wrap gap-3">
                    <mosaik-button label="Open the third picture" icon="image" appearance="soft" (click)="openAt(2)" />
                    <mosaik-button label="Step through" icon="arrow-right" appearance="soft" (click)="openAndStep()" />
                    <mosaik-button label="Jump to the last" icon="chevron-right" appearance="soft" (click)="openAndSelectLast()" />
                    <mosaik-button label="Close after three seconds" icon="clock" appearance="soft" (click)="openAndClose()" />
                    <mosaik-button label="Previous from the end" icon="arrow-left" appearance="soft" (click)="openAndStepBack()" />
                </div>
                <mosaik-text [text]="referenceSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="5. Dialog surface"
                description="ngp-image-preview applies ngpImagePreviewDialogSurface to the Mosaik dialog it opens in. The same directive inside any dialog content turns that dialog into an invisible host; compare it with a regular dialog."
            >
                <div class="flex min-w-0 flex-wrap gap-3">
                    <mosaik-button label="Regular dialog" appearance="soft" (click)="openDialog(false)" />
                    <mosaik-button label="Dialog with the preview surface" variant="primary" (click)="openDialog(true)" />
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ImagePreviewPageComponent {
    // #region Fields

    private readonly _destroyRef = inject(DestroyRef);
    private readonly _dialogService = inject(DialogService);
    private readonly _imagePreviewService = inject(ImagePreviewService);
    private readonly _lastReference = signal('No preview opened through the service yet.');

    // #endregion

    // #region Properties

    /**
     * The picture of the first section.
     */
    protected readonly featured: ISampleImage = GALLERY_IMAGES[0] as ISampleImage;

    /**
     * The picture the initials avatar opens through its preview input.
     */
    protected readonly replacement: ISampleImage = GALLERY_IMAGES[2] as ISampleImage;

    /**
     * The pictures of the gallery.
     */
    protected readonly gallery = GALLERY_IMAGES;

    /**
     * The profile pictures of the avatar section.
     */
    protected readonly portraits = PORTRAIT_IMAGES;

    /**
     * The selectable initial zoom factors.
     */
    protected readonly zoomOptions: ReadonlyArray<number> = [1, 2];

    /**
     * The selectable initial rotations in degrees.
     */
    protected readonly rotationOptions: ReadonlyArray<number> = [0, 90, 180];

    /**
     * The selectable avatar sizes.
     */
    protected readonly avatarSizes: ReadonlyArray<'small' | 'medium' | 'large' | 'giant'> = ['small', 'medium', 'large', 'giant'];

    /**
     * Whether the picture of the first section stays closed when clicked.
     */
    protected readonly previewDisabled = signal(false);

    /**
     * Whether Escape and the arrow keys control the viewer.
     */
    protected readonly keyboard = signal(true);

    /**
     * Whether a click on the backdrop closes the viewer.
     */
    protected readonly backdropClosable = signal(true);

    /**
     * The initial zoom factor of the viewer.
     */
    protected readonly zoom = signal(1);

    /**
     * The initial clockwise rotation of the viewer in degrees.
     */
    protected readonly rotation = signal(0);

    /**
     * The size of the avatars.
     */
    protected readonly avatarSize = signal<'small' | 'medium' | 'large' | 'giant'>('large');

    /**
     * Whether the gallery opens its given collection instead of the descendant pictures.
     */
    protected readonly replaceCollection = signal(false);

    /**
     * The viewer options shared by the first, the third and the fourth section.
     */
    protected readonly config = computed<IImagePreviewConfig>(() => ({
        backdropClosable: this.backdropClosable(),
        keyboard: this.keyboard(),
        maxZoom: 4,
        minZoom: 1,
        rotation: this.rotation(),
        zoom: this.zoom(),
        zoomStep: 0.5,
    }));

    /**
     * The gallery sources in reverse order: the collection the gallery opens when it replaces its descendants.
     */
    protected readonly reversedSources: ReadonlyArray<string> = [...GALLERY_IMAGES].reverse().map((image) => image.src);

    /**
     * Describes the viewer options.
     */
    protected readonly configSummary = computed(() => {
        const config = this.config();
        return this.previewDisabled()
            ? 'previewDisabled is set: clicks on the picture do nothing; Open from code is ignored as well.'
            : `config: zoom ${config.zoom}×, rotation ${config.rotation}°, keyboard ${config.keyboard ? 'on' : 'off'}, backdrop closes ${config.backdropClosable ? 'yes' : 'no'}.`;
    });

    /**
     * Describes which collection the gallery opens.
     */
    protected readonly groupSummary = computed(() =>
        this.replaceCollection()
            ? 'The group opens the given collection in reverse order, at the index of the clicked picture.'
            : 'The group reads source, alternative text and size from each descendant mosaik-image.',
    );

    /**
     * Describes what the last reference reported.
     */
    protected readonly referenceSummary = this._lastReference.asReadonly();

    // #endregion

    // #region Methods

    /**
     * Opens the gallery at one picture.
     */
    protected openAt(index: number): void {
        this.track(this.open(index), `Opened picture ${index + 1} of ${GALLERY_IMAGES.length}.`);
    }

    /**
     * Opens the gallery and steps forward with `next` until the last picture.
     */
    protected openAndStep(): void {
        const reference = this.open(0);
        this.track(reference, 'Opened picture 1; next() steps forward every 1.5 seconds.');
        interval(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(take(GALLERY_IMAGES.length - 1), takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.next());
    }

    /**
     * Opens the gallery at its end and steps back with `previous`.
     */
    protected openAndStepBack(): void {
        const reference = this.open(GALLERY_IMAGES.length - 1);
        this.track(reference, 'Opened the last picture; previous() steps back every 1.5 seconds.');
        interval(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(take(GALLERY_IMAGES.length - 1), takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.previous());
    }

    /**
     * Opens the gallery and jumps to its last picture with `select`.
     */
    protected openAndSelectLast(): void {
        const reference = this.open(0);
        this.track(reference, `Opened picture 1; select(${GALLERY_IMAGES.length - 1}) jumps to the last picture.`);
        timer(STEP_INTERVAL_IN_MILLISECONDS)
            .pipe(takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.select(GALLERY_IMAGES.length - 1));
    }

    /**
     * Opens the gallery and closes it through the reference after three seconds.
     */
    protected openAndClose(): void {
        const reference = this.open(0);
        this.track(reference, 'Opened picture 1; close() disposes the viewer after three seconds.');
        timer(AUTO_CLOSE_IN_MILLISECONDS)
            .pipe(takeUntil(reference.closed), takeUntilDestroyed(this._destroyRef))
            .subscribe(() => reference.close());
    }

    /**
     * Opens a Mosaik dialog with or without the image preview surface.
     */
    protected openDialog(transparent: boolean): void {
        this._dialogService.show<ISurfaceDialogData>(SurfaceDialogContentComponent, {
            data: { image: GALLERY_IMAGES[1] as ISampleImage, transparent },
            hasBackdrop: true,
            backdropStrategy: 'own',
            clickOutsideToClose: true,
            pressEscapeToClose: true,
            size: { width: '36rem' },
            maxSize: { width: '100vw', height: '100vh' },
        });
    }

    /**
     * Opens the gallery through the service with the shared options.
     */
    private open(index: number): ImagePreviewRef {
        return this._imagePreviewService.open(
            GALLERY_IMAGES.map((image) => ({ src: image.src, alt: image.alt, width: image.width, height: image.height })),
            { ...this.config(), labels: { close: 'Close the gallery', viewer: 'Gallery preview' } },
            index,
        );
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
