// #region Imports

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { PickerCreateActionComponent } from './PickerCreateActionComponent';

// #endregion

vi.mock('@pixel-brewery/mosaik-elements-angular', () => ({
    ButtonComponent: class ButtonComponent {},
    IconNameDirective: class IconNameDirective {},
}));

/** Extracts the inline `template` of a component source, resolving the escapes a literal needs. */
function inlineTemplateOf(fileName: string): string {
    const source = readFileSync(join(import.meta.dirname, fileName), 'utf8');
    const start = source.indexOf('template: `');

    if (start === -1) {
        throw new Error(`${fileName} has no inline template.`);
    }

    let index = start + 'template: `'.length;
    let block = '';

    while (index < source.length && source[index] !== '`') {
        if (source[index] === '\\') {
            block += source[index + 1];
            index += 2;
            continue;
        }

        block += source[index];
        index += 1;
    }

    const lines = block.split('\n');
    const indent = Math.min(...lines.filter((line) => line.trim() !== '').map((line) => line.length - line.trimStart().length));

    return lines
        .map((line) => line.slice(indent))
        .join('\n')
        .trim();
}

describe('Picker create action', () => {
    it('keeps the primary add action sticky above the scrollable picker results', () => {
        // Arrange
        const component = readFileSync(join(import.meta.dirname, 'PickerCreateActionComponent.ts'), 'utf8');

        // Act
        const template = inlineTemplateOf('PickerCreateActionComponent.ts');

        // assert
        expect(component).toContain("class: 'sticky top-0 z-10 block shrink-0'");
        expect(template).toContain('[iconName]="\'add\'"');
        expect(template).toContain('[appearance]="\'solid\'"');
        expect(template).toContain('[variant]="\'primary\'"');
        expect(template).toContain('[disabled]="disabled()"');
        expect(template).toContain('(click)="onCreate($event)"');
    });

    it('emits create and keeps the click inside the action', () => {
        // Arrange
        const { component, created } = createAction(false);
        const event = new MouseEvent('click', { bubbles: true, cancelable: true });
        const stopPropagation = vi.spyOn(event, 'stopPropagation');

        // Act
        component.onCreate(event);

        // Assert
        expect(created).toHaveBeenCalledTimes(1);
        expect(event.defaultPrevented).toBe(true);
        expect(stopPropagation).toHaveBeenCalledTimes(1);
    });

    it('does not emit create while the action is disabled', () => {
        // Arrange
        const { component, created } = createAction(true);

        // Act
        component.onCreate(new MouseEvent('click', { bubbles: true, cancelable: true }));

        // Assert
        expect(created).not.toHaveBeenCalled();
    });
});

/** Creates the action with a spec-owned disabled state and a listener on its create output. */
function createAction(disabled: boolean): {
    readonly component: { onCreate(event: Event): void };
    readonly created: ReturnType<typeof vi.fn>;
} {
    const component = TestBed.runInInjectionContext(() => new PickerCreateActionComponent());
    Object.defineProperty(component, 'disabled', { value: signal(disabled) });
    const created = vi.fn();
    component.create.subscribe(created);

    return { component: component as unknown as { onCreate(event: Event): void }, created };
}
