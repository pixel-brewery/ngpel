import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { DemoNavigationViewPresenter } from './DemoNavigationViewPresenter';

describe('DemoNavigationViewPresenter', () => {
    it('groups the pages by their navigation group in route order', () => {
        // arrange
        TestBed.configureTestingModule({
            providers: [
                provideRouter([
                    { path: 'pipes', data: { navigation: { label: 'Pipes', group: 'Formatting', icon: 'text' } }, children: [] },
                    { path: 'rail', data: { navigation: { label: 'Rail', group: 'Navigation', icon: 'panel-right' } }, children: [] },
                    { path: 'markdown', data: { navigation: { label: 'Markdown', group: 'Formatting', icon: 'code' } }, children: [] },
                ]),
                DemoNavigationViewPresenter,
            ],
        });

        // act
        const presenter = TestBed.inject(DemoNavigationViewPresenter);

        // assert
        expect(presenter.groups.map((group) => [group.header, group.links.map((link) => link.handle)])).toEqual([
            ['Formatting', ['route:/pipes', 'route:/markdown']],
            ['Navigation', ['route:/rail']],
        ]);
    });
});
