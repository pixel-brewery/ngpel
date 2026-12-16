import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { RailDrawerOpener } from './RailDrawerOpener';
import { RailPageViewPresenter } from './RailPageViewPresenter';

function setup(): { presenter: RailPageViewPresenter; open: ReturnType<typeof vi.fn> } {
    const open = vi.fn(() => 'drawer-7');
    TestBed.configureTestingModule({
        providers: [RailPageViewPresenter, { provide: RailDrawerOpener, useValue: { open } }],
    });
    return { presenter: TestBed.inject(RailPageViewPresenter), open };
}

describe('RailPageViewPresenter', () => {
    it('reports the opened drawer and how many were opened', () => {
        // arrange
        const { presenter } = setup();
        presenter.openDrawerCommand.execute();

        // act
        presenter.openDrawerCommand.execute();

        // assert
        expect(presenter.drawerReport()).toBe('Opened drawer drawer-7; 2 opened so far.');
    });

    it('requests the comments with a new request every time', () => {
        // arrange
        const { presenter } = setup();
        presenter.openCommentsCommand.execute();
        const first = presenter.contentRequest();

        // act
        presenter.openCommentsCommand.execute();

        // assert
        expect([presenter.contentRequest(), presenter.contentRequest() === first]).toEqual([{ target: 'comments' }, false]);
    });

    it('reports the share action the page handles itself', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.shareCommand.execute();

        // assert
        expect(presenter.railReport()).toBe('Share has no target: the page handled its click.');
    });
});
