// #region Imports

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SelectComponent } from '@pixel-brewery/mosaik-elements-angular';
import { Subject } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UserSelectDirective } from './UserSelectDirective';

// #endregion

vi.mock('@pixel-brewery/mosaik-elements-angular', () => ({
    SelectComponent: class {},
}));

describe('UserSelectDirective', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('reports the first choice on a select without a value', () => {
        // Arrange
        const { selectionChanged, selections } = createDirective(null);

        // Act
        selectionChanged.next({ oldValue: null, newValue: 'grace' });

        // Assert
        expect(selections).toEqual(['grace']);
    });

    it('reports a choice that replaces the bound value', () => {
        // Arrange
        const { selectionChanged, selections } = createDirective('ada');

        // Act
        selectionChanged.next({ oldValue: 'ada', newValue: 'alan' });

        // Assert
        expect(selections).toEqual(['alan']);
    });

    it('ignores a selection that mirrors the bound value', () => {
        // Arrange
        const { selectionChanged, selections } = createDirective('ada');

        // Act
        selectionChanged.next({ oldValue: null, newValue: 'ada' });

        // Assert
        expect(selections).toEqual([]);
    });

    it('ignores a selection without a value', () => {
        // Arrange
        const { selectionChanged, selections } = createDirective('ada');

        // Act
        selectionChanged.next({ oldValue: 'ada', newValue: null });

        // Assert
        expect(selections).toEqual([]);
    });
});

function createDirective(boundValue: string | null): { selectionChanged: Subject<unknown>; selections: Array<string> } {
    const selectionChanged = new Subject<unknown>();
    const select = { selectionChanged, value: signal(boundValue) };
    TestBed.configureTestingModule({ providers: [{ provide: SelectComponent, useValue: select }] });
    const directive = TestBed.runInInjectionContext(() => new UserSelectDirective());
    const selections: Array<string> = [];
    directive.userSelected.subscribe((value) => selections.push(value));
    return { selectionChanged, selections };
}
