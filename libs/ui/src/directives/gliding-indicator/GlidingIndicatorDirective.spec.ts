// #region Imports

import { ApplicationRef, ElementRef, Renderer2, RendererFactory2, signal, type WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GlidingIndicatorDirective } from './GlidingIndicatorDirective';

// #endregion

describe('GlidingIndicatorDirective', () => {
    let host: HTMLElement;
    let active: WritableSignal<unknown>;

    beforeEach(() => {
        host = document.createElement('div');
        host.innerHTML = '<a class="first"></a><a class="second"></a>';
        document.body.append(host);
        vi.spyOn(host, 'getBoundingClientRect').mockReturnValue(new DOMRect(10, 20, 200, 100));
        vi.spyOn(host.querySelector('.first') as HTMLElement, 'getBoundingClientRect').mockReturnValue(new DOMRect(15, 30, 50, 20));
        vi.spyOn(host.querySelector('.second') as HTMLElement, 'getBoundingClientRect').mockReturnValue(new DOMRect(15, 60, 80, 24));
        active = signal<unknown>('first');
        TestBed.configureTestingModule({
            providers: [
                { provide: ElementRef, useValue: new ElementRef(host) },
                { provide: Renderer2, useFactory: (factory: RendererFactory2) => factory.createRenderer(null, null), deps: [RendererFactory2] },
            ],
        });
        TestBed.runInInjectionContext(() => {
            const directive = new GlidingIndicatorDirective();
            Object.assign(directive, { active, target: signal('.active') });
        });
    });

    afterEach(() => {
        TestBed.resetTestingModule();
        host.remove();
        vi.restoreAllMocks();
    });

    it('places the indicator on the active descendant', () => {
        // arrange
        host.querySelector('.first')?.classList.add('active');

        // act
        TestBed.inject(ApplicationRef).tick();

        // assert
        expect(boxOf(host)).toEqual(['5px', '10px', '50px', '20px']);
        expect(host.hasAttribute('data-ngp-indicator')).toBe(true);
    });

    it('appears without gliding and glides from then on', async () => {
        // arrange
        host.querySelector('.first')?.classList.add('active');
        TestBed.inject(ApplicationRef).tick();
        const appearsInstantly = host.hasAttribute('data-ngp-indicator-instant');

        // act
        await new Promise((resolve) => requestAnimationFrame(resolve));

        // assert
        expect(appearsInstantly).toBe(true);
        expect(host.hasAttribute('data-ngp-indicator-instant')).toBe(false);
    });

    it('moves to the next active descendant', () => {
        // arrange
        host.querySelector('.first')?.classList.add('active');
        TestBed.inject(ApplicationRef).tick();
        host.querySelector('.first')?.classList.remove('active');
        host.querySelector('.second')?.classList.add('active');

        // act
        active.set('second');
        TestBed.inject(ApplicationRef).tick();

        // assert
        expect(boxOf(host)).toEqual(['5px', '40px', '80px', '24px']);
    });

    it('hides the indicator when nothing is active', () => {
        // arrange
        host.querySelector('.first')?.classList.add('active');
        TestBed.inject(ApplicationRef).tick();
        host.querySelector('.first')?.classList.remove('active');

        // act
        active.set(null);
        TestBed.inject(ApplicationRef).tick();

        // assert
        expect(host.hasAttribute('data-ngp-indicator')).toBe(false);
    });
});

/** Reads the box the directive published for the indicator. */
function boxOf(host: HTMLElement): ReadonlyArray<string> {
    return ['x', 'y', 'width', 'height'].map((name) => host.style.getPropertyValue(`--ngp-indicator-${name}`));
}
