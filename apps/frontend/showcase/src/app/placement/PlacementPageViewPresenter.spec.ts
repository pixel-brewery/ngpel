import { TestBed } from '@angular/core/testing';
import { ViewportClearanceService } from '@pixel-brewery/ngpel-ui';
import { describe, expect, it, vi } from 'vitest';
import { PlacementDrawerOpener } from './PlacementDrawerOpener';
import { PlacementPageViewPresenter } from './PlacementPageViewPresenter';

function setup(): { presenter: PlacementPageViewPresenter; clearance: ViewportClearanceService } {
    TestBed.configureTestingModule({
        providers: [ViewportClearanceService, PlacementPageViewPresenter, { provide: PlacementDrawerOpener, useValue: { open: vi.fn(() => 'drawer-3') } }],
    });
    return { presenter: TestBed.inject(PlacementPageViewPresenter), clearance: TestBed.inject(ViewportClearanceService) };
}

describe('PlacementPageViewPresenter', () => {
    it('applies and reports a position the panel reported', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.changePositionCommand.execute({ x: 10.4, y: 20.6, width: 300, height: 250 });

        // assert
        expect([presenter.positionText(), presenter.positionReport()]).toEqual(['x 10, y 21, 300 × 250', 'positionChange reported x 10, y 21, 300 × 250.']);
    });

    it('returns the panel to its initial position', () => {
        // arrange
        const { presenter } = setup();
        presenter.changePositionCommand.execute({ x: 10, y: 20, width: 300, height: 250 });

        // act
        presenter.resetPositionCommand.execute();

        // assert
        expect(presenter.position()).toEqual({ x: 120, y: 160, width: 360, height: 420 });
    });

    it('blocks floating surfaces while the dense content is shown', () => {
        // arrange
        const { presenter, clearance } = setup();

        // act
        presenter.setDenseContentCommand.execute(true);

        // assert
        expect(clearance.blocked()).toBe(true);
    });

    it('releases the block when it is disposed', () => {
        // arrange
        const { presenter, clearance } = setup();
        presenter.setDenseContentCommand.execute(true);

        // act
        presenter.dispose();

        // assert
        expect(clearance.blocked()).toBe(false);
    });

    it('reports the opened drawer', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.openDrawerCommand.execute();

        // assert
        expect(presenter.drawerReport()).toBe('Opened drawer drawer-3.');
    });
});
