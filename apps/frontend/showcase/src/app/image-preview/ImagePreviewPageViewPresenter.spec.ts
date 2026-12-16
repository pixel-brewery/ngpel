import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GALLERY_IMAGES } from './GALLERY_IMAGES';
import { ImagePreviewOverlays } from './ImagePreviewOverlays';
import { ImagePreviewPageViewPresenter } from './ImagePreviewPageViewPresenter';

interface IReferenceDouble {
    readonly closed: Subject<void>;
    readonly next: ReturnType<typeof vi.fn>;
    readonly previous: ReturnType<typeof vi.fn>;
    readonly select: ReturnType<typeof vi.fn>;
    readonly close: ReturnType<typeof vi.fn>;
}

function setup(): {
    presenter: ImagePreviewPageViewPresenter;
    overlays: { openGallery: ReturnType<typeof vi.fn>; openSurfaceDialog: ReturnType<typeof vi.fn> };
    reference: IReferenceDouble;
} {
    const reference: IReferenceDouble = { closed: new Subject<void>(), next: vi.fn(), previous: vi.fn(), select: vi.fn(), close: vi.fn() };
    const overlays = { openGallery: vi.fn(() => reference), openSurfaceDialog: vi.fn() };
    TestBed.configureTestingModule({ providers: [ImagePreviewPageViewPresenter, { provide: ImagePreviewOverlays, useValue: overlays }] });
    return { presenter: TestBed.inject(ImagePreviewPageViewPresenter), overlays, reference };
}

describe('ImagePreviewPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('opens the gallery at the picture with the shared options', () => {
        // arrange
        const { presenter, overlays } = setup();
        presenter.selectZoomCommand.execute(2);

        // act
        presenter.openAtCommand.execute(2);

        // assert
        expect(overlays.openGallery).toHaveBeenCalledWith(2, expect.objectContaining({ zoom: 2, rotation: 0, keyboard: true, backdropClosable: true }));
    });

    it('reports the closing of the opened preview', () => {
        // arrange
        const { presenter, reference } = setup();
        presenter.openAtCommand.execute(2);

        // act
        reference.closed.next();

        // assert
        expect(presenter.referenceSummary()).toBe(`closed reported: Opened picture 3 of ${GALLERY_IMAGES.length}.`);
    });

    it('steps forward until the last picture', () => {
        // arrange
        const { presenter, reference } = setup();
        presenter.openAndStepCommand.execute();

        // act
        vi.advanceTimersByTime(1500 * GALLERY_IMAGES.length);

        // assert
        expect(reference.next).toHaveBeenCalledTimes(GALLERY_IMAGES.length - 1);
    });

    it('stops stepping once the preview closes', () => {
        // arrange
        const { presenter, reference } = setup();
        presenter.openAndStepBackCommand.execute();
        reference.closed.next();

        // act
        vi.advanceTimersByTime(1500 * GALLERY_IMAGES.length);

        // assert
        expect(reference.previous).not.toHaveBeenCalled();
    });

    it('closes the preview through the reference after three seconds', () => {
        // arrange
        const { presenter, reference } = setup();
        presenter.openAndCloseCommand.execute();

        // act
        vi.advanceTimersByTime(3000);

        // assert
        expect(reference.close).toHaveBeenCalledOnce();
    });

    it('opens the dialog with the image preview surface', () => {
        // arrange
        const { presenter, overlays } = setup();

        // act
        presenter.openDialogCommand.execute(true);

        // assert
        expect(overlays.openSurfaceDialog).toHaveBeenCalledWith(true);
    });

    it('describes a disabled preview', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.setPreviewDisabledCommand.execute(true);

        // assert
        expect(presenter.configSummary()).toBe('previewDisabled is set: clicks on the picture do nothing; Open from code is ignored as well.');
    });
});
