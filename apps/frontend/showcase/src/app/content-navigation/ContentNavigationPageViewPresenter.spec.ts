import { TestBed } from '@angular/core/testing';
import { ContentNavigationContext } from '@pixel-brewery/ngpel-ui';
import { describe, expect, it, vi } from 'vitest';
import { ContentNavigationPageViewPresenter } from './ContentNavigationPageViewPresenter';

function setup(): { presenter: ContentNavigationPageViewPresenter; context: ContentNavigationContext } {
    TestBed.configureTestingModule({ providers: [ContentNavigationContext, ContentNavigationPageViewPresenter] });
    return { presenter: TestBed.inject(ContentNavigationPageViewPresenter), context: TestBed.inject(ContentNavigationContext) };
}

describe('ContentNavigationPageViewPresenter', () => {
    it('navigates through the shared context', () => {
        // arrange
        const { presenter, context } = setup();
        const navigate = vi.fn();
        context.register({ id: 'testing', label: 'Testing', level: 1 }, navigate);

        // act
        presenter.navigateCommand.execute('testing');

        // assert
        expect([navigate.mock.calls.length, context.activeItemId()]).toEqual([1, 'testing']);
    });

    it('reports the destination the context marks', () => {
        // arrange
        const { presenter, context } = setup();
        context.register({ id: 'rollout', label: 'Rollout', level: 1 });

        // act
        presenter.activateCommand.execute('rollout');

        // assert
        expect(presenter.activeReport()).toBe('activeItemId is rollout; 1 destinations are registered.');
    });

    it('chooses the orientation of the table of contents', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.selectTocOrientationCommand.execute('horizontal');

        // assert
        expect(presenter.tocOrientation()).toBe('horizontal');
    });
});
