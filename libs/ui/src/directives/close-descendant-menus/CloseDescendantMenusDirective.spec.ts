// #region Imports

import { ElementRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CloseDescendantMenusDirective } from './CloseDescendantMenusDirective';

// #endregion

vi.mock('@pixel-brewery/mosaik-elements-angular/components/drop-down-button', () => ({
    DropDownButtonComponent: class {},
}));

type MenuElement = HTMLElement & { isDropDownOpen: boolean };

describe('CloseDescendantMenusDirective', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('closes every open menu inside its host', () => {
        // Arrange
        const first = createMenu(true);
        const nested = createMenu(true);
        const directive = createDirective([first, nested]);

        // Act
        directive.close();

        // Assert
        expect([first.isDropDownOpen, nested.isDropDownOpen]).toEqual([false, false]);
    });

    it('leaves closed menus untouched', () => {
        // Arrange
        const writes: Array<boolean> = [];
        const closed = createMenu(false);
        Object.defineProperty(closed, 'isDropDownOpen', {
            get: () => false,
            set: (value: boolean) => writes.push(value),
        });
        const directive = createDirective([closed]);

        // Act
        directive.close();

        // Assert
        expect(writes).toEqual([]);
    });
});

function createMenu(open: boolean): MenuElement {
    const element = document.createElement('mosaik-drop-down-button') as MenuElement;
    element.isDropDownOpen = open;

    return element;
}

function createDirective(menus: ReadonlyArray<MenuElement>): CloseDescendantMenusDirective {
    const directive = TestBed.runInInjectionContext(() => new CloseDescendantMenusDirective());
    // JIT specs never see signal queries: the spec owns the query result.
    Object.assign(directive, { _menus: signal(menus.map((element) => ({ elementRef: new ElementRef(element) }))) });

    return directive;
}
