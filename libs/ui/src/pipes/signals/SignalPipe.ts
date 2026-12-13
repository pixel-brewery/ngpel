// #region Imports

import { isSignal, Pipe, type PipeTransform, type Signal, signal, untracked, type WritableSignal } from '@angular/core';

// #endregion

/**
 * Wraps a template expression in a signal, so a plain value can be handed to an input, a directive
 * or a helper that expects one: `<ngp-chart [series]="rows() | ngpSignal" />`.
 *
 * A value that already is a signal is passed through unchanged. A plain value is written into one
 * signal the pipe keeps, so the consumer sees a stable reference and merely a new value whenever
 * the expression changes. The pipe is impure by necessity: a pure pipe would not run again for a
 * changed value once the reference stayed the same. The new value is written outside the
 * template's reactive context, because Angular forbids signal writes while it renders.
 *
 * @public
 */
@Pipe({ name: 'ngpSignal', pure: false })
export class SignalPipe<TValue = unknown> implements PipeTransform {
    // #region Fields

    private _source: WritableSignal<unknown> | null = null;

    // #endregion

    // #region Methods

    /**
     * Returns `value` as a signal. The value type is inferred per call, so a template keeps the type
     * of the expression it passes in.
     *
     * @public
     * @typeParam TResult The type of the value.
     * @param value The signal to pass through, or the plain value to wrap.
     * @returns The signal carrying the value.
     */
    public transform<TResult extends TValue>(value: Signal<TResult> | TResult): Signal<TResult> {
        if (isSignal(value)) {
            this._source = null;

            return value;
        }

        const plain = value as TResult;
        if (this._source === null) {
            this._source = signal<unknown>(plain);
        } else {
            const source = this._source;
            untracked(() => source.set(plain));
        }

        return this._source as Signal<TResult>;
    }

    // #endregion
}
