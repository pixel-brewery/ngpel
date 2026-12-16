import { describe, expect, it } from 'vitest';
import { GroupedNumberPipe } from './GroupedNumberPipe';

describe('GroupedNumberPipe', () => {
    it('groups the thousands', () => {
        // arrange
        const pipe = new GroupedNumberPipe();

        // act
        const text = pipe.transform(-12500);

        // assert
        expect(text).toBe('-12,500');
    });

    it('signs a positive value on request', () => {
        // arrange
        const pipe = new GroupedNumberPipe();

        // act
        const text = pipe.transform(1000, true);

        // assert
        expect(text).toBe('+1,000');
    });
});
