import { describe, expect, it } from 'vitest';
import { demoNavigationOf } from './demoNavigationOf';

describe('demoNavigationOf', () => {
    it('lists a page with its label, group and icon', () => {
        // arrange
        const routes = [{ path: 'pipes', data: { navigation: { label: 'Pipes', group: 'Formatting', icon: 'text' } } }];

        // act
        const items = demoNavigationOf(routes);

        // assert
        expect(items).toEqual([{ label: 'Pipes', group: 'Formatting', icon: 'text', path: '/pipes' }]);
    });

    it('still lists a page that declares nothing', () => {
        // arrange
        const routes = [{ path: 'new-demo' }];

        // act
        const items = demoNavigationOf(routes);

        // assert
        expect(items).toEqual([{ label: '/new-demo', group: 'Demos', icon: 'text', path: '/new-demo' }]);
    });

    it('leaves out redirects', () => {
        // arrange
        const routes = [{ path: '', redirectTo: 'activity-log' }];

        // act
        const items = demoNavigationOf(routes);

        // assert
        expect(items).toEqual([]);
    });
});
