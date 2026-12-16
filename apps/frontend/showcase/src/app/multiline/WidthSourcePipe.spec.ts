import { ElementRef } from '@angular/core';
import { describe, expect, it } from 'vitest';
import { WidthSourcePipe } from './WidthSourcePipe';

describe('WidthSourcePipe', () => {
    it('passes the element itself', () => {
        // arrange
        const pipe = new WidthSourcePipe();
        const element = document.createElement('div');

        // act
        const source = pipe.transform(element, 'element');

        // assert
        expect(source).toBe(element);
    });

    it('hands out the same ElementRef for the same element', () => {
        // arrange
        const pipe = new WidthSourcePipe();
        const element = document.createElement('div');
        const first = pipe.transform(element, 'element-ref');

        // act
        const second = pipe.transform(element, 'element-ref');

        // assert
        expect([second, (second as ElementRef<HTMLElement>).nativeElement]).toEqual([first, element]);
    });

    it('wraps the ElementRef in a holder object', () => {
        // arrange
        const pipe = new WidthSourcePipe();
        const element = document.createElement('div');
        const elementRef = pipe.transform(element, 'element-ref');

        // act
        const holder = pipe.transform(element, 'component');

        // assert
        expect(holder).toEqual({ elementRef });
    });

    it('drops the match for none', () => {
        // arrange
        const pipe = new WidthSourcePipe();

        // act
        const source = pipe.transform(document.createElement('div'), 'none');

        // assert
        expect(source).toBeNull();
    });
});
