import { ElementRef, signal, ViewContainerRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { InputSuggestionSource } from './InputSuggestionSource';
import { InputSuggestionsDirective } from './InputSuggestionsDirective';
import type { ITextSuggestionMenuState } from './ITextSuggestionMenuState';

vi.mock('@pixel-brewery/mosaik-elements-angular/components/text-suggestions', () => ({
    SuggestionMenuComponent: class SuggestionMenuComponent {},
}));

interface ISuggestionLifecycle {
    onCompositionStart(): void;

    onCompositionEnd(event: CompositionEvent): void;
}

const ALPHA = { id: 'alpha', label: 'Alpha', value: 'first value' };
const BETA = { id: 'beta', label: 'Beta', value: 'second value' };
const MESSAGES = { label: 'Suggestions', loading: 'Loading', empty: 'No matches', error: 'Lookup failed' };

describe('InputSuggestionsDirective', () => {
    beforeEach(() => vi.useFakeTimers());

    afterEach(() => {
        TestBed.resetTestingModule();
        vi.useRealTimers();
    });

    it('debounces the whole normalized value and publishes the caller messages and attribution', async () => {
        // Arrange
        const source = vi.fn(() => [ALPHA]);
        const { directive, host, menu, state } = createDirective(source);
        host.value = '  alpha   beta  ';

        // Act
        directive.refresh();
        expect(state()?.loading).toBe(true);
        expect(source).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(300);

        // Assert
        expect(source).toHaveBeenCalledWith('alpha beta', expect.any(AbortSignal));
        expect(menu.instance.show).toHaveBeenLastCalledWith(host, { items: [ALPHA], selectedIndex: 0, loading: false, error: false });
        expect(menu.element.intl).toEqual(MESSAGES);
        expect(menu.element.attribution).toBe('Source attribution');
    });

    it('gives the Mosaik menu the stable menu ID that the editor ARIA references', async () => {
        // Arrange
        const { directive, host, menu } = createDirective(() => [ALPHA, BETA]);
        host.value = 'query';

        // Act
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        // Assert
        expect(menu.element.menuId).toBe(directive.menuId);
        expect(host.getAttribute('aria-controls')).toBe(directive.menuId);
        expect(host.getAttribute('aria-activedescendant')).toBe(`${directive.menuId}-option-0`);
    });

    it('hides the Mosaik menu on Escape', async () => {
        // Arrange
        const { directive, host, menu } = createDirective(() => [ALPHA]);
        host.value = 'query';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        // Act
        const escape = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
        host.dispatchEvent(escape);

        // Assert
        expect(escape.defaultPrevented).toBe(true);
        expect(menu.instance.hide).toHaveBeenCalledOnce();
        expect(directive.isOpen()).toBe(false);
        expect(host.hasAttribute('aria-controls')).toBe(false);
    });

    it('aborts an older lookup and ignores its eventual result', async () => {
        // Arrange
        let completeOlder!: (items: Array<typeof ALPHA>) => void;
        const older = new Promise<Array<typeof ALPHA>>((resolve) => {
            completeOlder = resolve;
        });
        const source = vi.fn<InputSuggestionSource<typeof ALPHA>>().mockReturnValueOnce(older).mockReturnValueOnce([BETA]);
        const { directive, host, state } = createDirective(source);
        host.value = 'alpha';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        // Act
        host.value = 'beta';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);
        completeOlder([ALPHA]);
        await Promise.resolve();

        // Assert
        expect(source.mock.calls[0]?.[1].aborted).toBe(true);
        expect(state()?.items).toEqual([BETA]);
    });

    it('navigates options with the editor focused and emits the original typed option', async () => {
        // Arrange
        const { directive, host } = createDirective(() => [ALPHA, BETA]);
        const selected = vi.fn();
        directive.selected.subscribe(selected);
        host.value = 'query';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);
        host.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }));
        expect(host.getAttribute('aria-activedescendant')).toBe(`${directive.menuId}-option-1`);

        // Act
        const enter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
        host.dispatchEvent(enter);

        // Assert
        expect(enter.defaultPrevented).toBe(true);
        expect(selected).toHaveBeenCalledWith(BETA);
        expect(host.value).toBe('query');
        expect(host.getAttribute('aria-expanded')).toBe('false');
    });

    it('keeps keyboard and pointer selection in the visual group order', async () => {
        // Arrange
        const location = { key: 'location', label: 'Locations' };
        const first = { ...ALPHA, group: location };
        const secondInGroup = { id: 'alternate', label: 'Alternate', value: 'alternate', group: location };
        const { directive, host, state, choose } = createDirective(() => [first, BETA, secondInGroup]);
        const selected = vi.fn();
        directive.selected.subscribe(selected);
        host.value = 'query';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        host.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }));
        expect(state()?.selectedIndex).toBe(1);
        expect(state()?.items).toEqual([first, secondInGroup, BETA]);

        // Act
        choose(1);

        // Assert
        expect(selected).toHaveBeenCalledWith(secondInGroup);
    });

    it('uses the same selection path for suggestions chosen in the menu', async () => {
        // Arrange
        const { directive, host, choose } = createDirective(() => [ALPHA]);
        const selected = vi.fn();
        directive.selected.subscribe(selected);
        host.value = 'query';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        // Act
        choose(0);

        // Assert
        expect(selected).toHaveBeenCalledWith(ALPHA);
        expect(directive.isOpen()).toBe(false);
    });

    it('waits for IME composition to finish before searching', async () => {
        // Arrange
        const source = vi.fn(() => [ALPHA]);
        const { directive, host } = createDirective(source);
        const lifecycle = directive as unknown as ISuggestionLifecycle;
        lifecycle.onCompositionStart();
        host.value = 'さいたま';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);
        expect(source).not.toHaveBeenCalled();

        // Act
        lifecycle.onCompositionEnd(new CompositionEvent('compositionend'));
        await vi.advanceTimersByTimeAsync(300);

        // Assert
        expect(source).toHaveBeenCalledWith('さいたま', expect.any(AbortSignal));
    });

    it('aborts the lookup and restores existing ARIA when its injector is destroyed', async () => {
        // Arrange
        const source = vi.fn<InputSuggestionSource<typeof ALPHA>>().mockReturnValue(new Promise(() => undefined));
        const { directive, host, menu } = createDirective(source);
        host.setAttribute('role', 'searchbox');
        host.value = 'query';
        directive.refresh();
        await vi.advanceTimersByTimeAsync(300);

        // Act
        TestBed.resetTestingModule();

        // Assert
        expect(source.mock.calls[0]?.[1].aborted).toBe(true);
        expect(host.getAttribute('role')).toBe('searchbox');
        expect(host.hasAttribute('aria-expanded')).toBe(false);
        expect(menu.destroy).toHaveBeenCalledOnce();
    });
});

function createDirective(source: InputSuggestionSource<typeof ALPHA>) {
    const host = document.createElement('input');
    let choose!: (detail: { index: number }) => void;
    let currentState: ITextSuggestionMenuState | undefined;
    const element = { menuId: '', attribution: '', intl: { label: 'Suggestions', loading: '', empty: '', error: '' } };
    const menu = {
        element,
        destroy: vi.fn(),
        instance: {
            elementRef: new ElementRef(element),
            suggestionChosen: { subscribe: (listener: (detail: { index: number }) => void) => (choose = listener) },
            show: vi.fn((_anchor: HTMLElement, state: ITextSuggestionMenuState) => {
                currentState = state;
                return Promise.resolve();
            }),
            hide: vi.fn(),
            listElement: vi.fn().mockReturnValue(null),
            optionElement: vi.fn().mockReturnValue(null),
        },
    };
    TestBed.configureTestingModule({
        providers: [
            { provide: ElementRef, useValue: new ElementRef(host) },
            { provide: ViewContainerRef, useValue: { createComponent: () => menu } },
        ],
    });
    const directive = TestBed.runInInjectionContext(() => new InputSuggestionsDirective<typeof ALPHA>());
    Object.defineProperties(directive, {
        source: { value: signal(source) },
        messages: { value: signal(MESSAGES) },
        attribution: { value: signal('Source attribution') },
    });

    return { directive, host, menu, state: () => currentState, choose: (index: number) => choose({ index }) };
}
