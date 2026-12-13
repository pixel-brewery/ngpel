// #region Imports

import { signal, ɵSIGNAL as SIGNAL, type InputSignal, type Signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { IRailHost } from './IRailHost';
import { RailActionComponent } from './RailActionComponent';
import { RAIL_HOST } from './RailHostToken';

// #endregion

vi.mock('@pixel-brewery/mosaik-elements-angular', () => ({
    FloatingActionButtonComponent: class FloatingActionButtonComponent {},
    IconNameDirective: class IconNameDirective {},
    SkeletonComponent: class SkeletonComponent {},
    ToggleButtonComponent: class ToggleButtonComponent {},
    TooltipDirective: class TooltipDirective {},
}));

interface IRailActionTestApi {
    readonly canActivate: Signal<boolean>;
    onActivate(event: Event): void;
}

describe('RailActionComponent', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('activates its target content through the rail host', () => {
        // Arrange
        const { api, host } = createAction('ai', ['ai']);

        // Act
        api.onActivate(click());

        // Assert
        expect(host.activateContent).toHaveBeenCalledExactlyOnceWith('ai');
    });

    it('does not activate a target whose content is not registered', () => {
        // Arrange
        const { api, host } = createAction('ai', []);

        // Act
        api.onActivate(click());

        // Assert
        expect(api.canActivate()).toBe(false);
        expect(host.activateContent).not.toHaveBeenCalled();
    });

    it('does not activate while disabled through a signal', () => {
        // Arrange
        const { api, host, component } = createAction('ai', ['ai']);
        setSignalInput(component.disabled, signal(true));

        // Act
        api.onActivate(click());

        // Assert
        expect(api.canActivate()).toBe(false);
        expect(host.activateContent).not.toHaveBeenCalled();
    });

    it('does not activate while loading', () => {
        // Arrange
        const { api, host, component } = createAction('ai', ['ai']);
        setSignalInput(component.loading, true);

        // Act
        api.onActivate(click());

        // Assert
        expect(host.activateContent).not.toHaveBeenCalled();
    });

    it('stays enabled without a target so a host directive can own the click', () => {
        // Arrange
        const { api, host } = createAction(null, []);

        // Act
        api.onActivate(click());

        // Assert
        expect(api.canActivate()).toBe(true);
        expect(host.activateContent).not.toHaveBeenCalled();
    });

    it('keeps the handled click from bubbling to enclosing hosts', () => {
        // Arrange
        const { api } = createAction('ai', ['ai']);
        const event = click();
        const stopPropagation = vi.spyOn(event, 'stopPropagation');

        // Act
        api.onActivate(event);

        // Assert
        expect(event.defaultPrevented).toBe(true);
        expect(stopPropagation).toHaveBeenCalledTimes(1);
    });
});

/** Creates a rail action whose host knows the given content keys. */
function createAction(
    target: string | null,
    contents: ReadonlyArray<string>,
): {
    readonly component: RailActionComponent;
    readonly api: IRailActionTestApi;
    readonly host: IRailHost & { readonly activateContent: ReturnType<typeof vi.fn> };
} {
    const host = {
        activeContentKey: signal<string | null>(null),
        activateContent: vi.fn(),
        hasContent: (key: string): boolean => contents.includes(key),
    };
    TestBed.configureTestingModule({ providers: [{ provide: RAIL_HOST, useValue: host }] });
    const component = TestBed.runInInjectionContext(() => new RailActionComponent());
    setSignalInput(component.target, target);

    return { component, api: component as unknown as IRailActionTestApi, host };
}

function click(): MouseEvent {
    return new MouseEvent('click', { bubbles: true, cancelable: true });
}

function setSignalInput<TValue>(input: InputSignal<TValue>, value: TValue): void {
    const node = input[SIGNAL];
    node.applyValueToInputSignal(node, value);
}
