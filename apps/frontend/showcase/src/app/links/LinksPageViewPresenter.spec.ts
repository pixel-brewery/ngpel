import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { LinksCommandLog } from './LinksCommandLog';
import { LinksPageViewPresenter } from './LinksPageViewPresenter';

function setup(): { presenter: LinksPageViewPresenter; log: LinksCommandLog } {
    TestBed.configureTestingModule({ providers: [provideRouter([]), LinksCommandLog, LinksPageViewPresenter] });
    return { presenter: TestBed.inject(LinksPageViewPresenter), log: TestBed.inject(LinksCommandLog) };
}

describe('LinksPageViewPresenter', () => {
    it('allows external links to open through the shared log', () => {
        // arrange
        const { presenter, log } = setup();

        // act
        presenter.setOpenExternalCommand.execute(true);

        // assert
        expect([log.openExternal(), presenter.openExternal()]).toEqual([true, true]);
    });

    it('reports the handle the page handlers executed last', () => {
        // arrange
        const { presenter, log } = setup();

        // act
        log.record('cmd:document.print');

        // assert
        expect(presenter.commandReport()).toBe("The page's handler executed cmd:document.print.");
    });

    it('reports that no handle was executed yet', () => {
        // arrange
        const { presenter } = setup();

        // act
        const report = presenter.commandReport();

        // assert
        expect(report).toBe('No cmd: or ext: handle has been executed yet.');
    });
});
