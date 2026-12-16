import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { SideNavigationCommandLog } from './SideNavigationCommandLog';
import { SideNavigationPageViewPresenter } from './SideNavigationPageViewPresenter';

function setup(): { presenter: SideNavigationPageViewPresenter; log: SideNavigationCommandLog } {
    TestBed.configureTestingModule({ providers: [SideNavigationCommandLog, SideNavigationPageViewPresenter] });
    return { presenter: TestBed.inject(SideNavigationPageViewPresenter), log: TestBed.inject(SideNavigationCommandLog) };
}

describe('SideNavigationPageViewPresenter', () => {
    it('applies the state the collapse toggle requested', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.collapseCommand.execute(true);

        // assert
        expect([presenter.compact(), presenter.navigationWidth(), presenter.collapseReport()]).toEqual([
            true,
            72,
            'collapsedChange reported true: the page collapsed the navigation.',
        ]);
    });

    it('reports the command the navigation executed', () => {
        // arrange
        const { presenter, log } = setup();

        // act
        log.record('cmd:mail.inbox');

        // assert
        expect(presenter.commandReport()).toBe('The command handler executed cmd:mail.inbox.');
    });

    it('adds an unread message', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.addMessageCommand.execute();

        // assert
        expect(presenter.unread()).toBe(5);
    });

    it('follows the breakpoint when the panel layout is automatic', () => {
        // arrange
        const { presenter } = setup();

        // act
        presenter.selectPanelLayoutCommand.execute('auto');

        // assert
        expect(presenter.panelOverlay()).toBeNull();
    });
});
