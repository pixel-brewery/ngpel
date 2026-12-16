import { TestBed } from '@angular/core/testing';
import { DIALOG_REF, DIALOG_REF_DATA } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { describe, expect, it, vi } from 'vitest';
import { GALLERY_IMAGES } from './GALLERY_IMAGES';
import { SurfaceDialogViewPresenter } from './SurfaceDialogViewPresenter';

function setup(transparent: boolean): { presenter: SurfaceDialogViewPresenter; close: ReturnType<typeof vi.fn> } {
    const close = vi.fn();
    TestBed.configureTestingModule({
        providers: [
            SurfaceDialogViewPresenter,
            { provide: DIALOG_REF, useValue: { close } },
            { provide: DIALOG_REF_DATA, useValue: { image: GALLERY_IMAGES[1], transparent } },
        ],
    });
    return { presenter: TestBed.inject(SurfaceDialogViewPresenter), close };
}

describe('SurfaceDialogViewPresenter', () => {
    it('closes the dialog', () => {
        // arrange
        const { presenter, close } = setup(false);

        // act
        presenter.closeCommand.execute();

        // assert
        expect(close).toHaveBeenCalledOnce();
    });

    it('explains the invisible surface', () => {
        // arrange
        const { presenter } = setup(true);

        // act
        const caption = presenter.caption;

        // assert
        expect(caption).toBe('ngpImagePreviewDialogSurface removed the dialog background, border and shadow; closing restores them.');
    });
});
