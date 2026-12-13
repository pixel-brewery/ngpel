// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, input, isSignal, type InputSignal, type Signal } from '@angular/core';
import {
    FloatingActionButtonComponent,
    IconNameDirective,
    SkeletonComponent,
    ToggleButtonComponent,
    TooltipDirective,
} from '@pixel-brewery/mosaik-elements-angular';
import type { Appearance, Variant } from '@pixel-brewery/mosaik-elements-foundation';
import { RAIL_HOST } from './RailHostToken';

// #endregion

/**
 * Renders one compact action that either activates independently declared rail content
 * or hosts another action directive when no target is supplied.
 *
 * @public
 */
@Component({
    selector: 'ngp-rail-action',
    imports: [FloatingActionButtonComponent, IconNameDirective, SkeletonComponent, ToggleButtonComponent, TooltipDirective],
    template: `
        @if (visible()) {
            @if (loading()) {
                <mosaik-skeleton
                    [style.--skeleton-border-radius]="floatingAction() ? '9999px' : null"
                    [height]="floatingAction() ? '52px' : '32px'"
                    [width]="floatingAction() ? (floatingLabel() ? '76px' : '52px') : '32px'"
                    [shimmer]="true"
                    [attr.test-id]="skeletonTestId() || null"
                />
            } @else if (floatingAction()) {
                <mosaik-fab
                    [style.--fab-border-radius]="'9999px'"
                    [attr.aria-label]="label()"
                    [mosaikTooltip]="label()"
                    [iconName]="icon()"
                    [variant]="variant()"
                    [appearance]="appearance()"
                    [size]="'large'"
                    [disabled]="!canActivate()"
                    [attr.test-id]="testId() || null"
                    (click)="onActivate($event)"
                >
                    <span slot="label" [class.sr-only]="!floatingLabel()">{{ floatingLabel() || label() }}</span>
                </mosaik-fab>
            } @else {
                <mosaik-toggle-button
                    [attr.aria-label]="label()"
                    [label]="_railHost.isFloating?.() ? floatingLabel() : ''"
                    [mosaikTooltip]="label()"
                    [iconName]="icon()"
                    [variant]="variant()"
                    [appearance]="appearance()"
                    [size]="'small'"
                    [disabled]="!canActivate()"
                    [attr.test-id]="testId() || null"
                    (click)="onActivate($event)"
                />
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'block',
    },
})
export class RailActionComponent {
    // #region Fields

    protected readonly _railHost = inject(RAIL_HOST);
    protected readonly floatingAction = this._railHost.usesFloatingActions ?? (() => false);

    // #endregion

    // #region Ctor
    // #endregion

    // #region Properties

    /**
     * Stable key of the rail content activated by this action. Omit the target
     * when a host directive handles the action instead.
     *
     * @public
     * @readonly
     */
    public readonly target: InputSignal<string | null> = input<string | null>(null);

    /**
     * Accessible label and tooltip for the compact action.
     *
     * @public
     * @readonly
     */
    public readonly label: InputSignal<string> = input.required<string>();

    /** Short visual label used when the action floats. */
    public readonly floatingLabel = input('');

    /**
     * Mosaik icon rendered by the compact action.
     *
     * @public
     * @readonly
     */
    public readonly icon: InputSignal<string> = input.required<string>();

    /**
     * Visual Mosaik variant of the action.
     *
     * @public
     * @readonly
     */
    public readonly variant: InputSignal<Variant> = input<Variant>('neutral');

    /**
     * Visual Mosaik appearance of the action.
     *
     * @public
     * @readonly
     */
    public readonly appearance: InputSignal<Appearance> = input<Appearance>('solid');

    /**
     * Indicates whether the action participates in the current rail.
     *
     * @public
     * @readonly
     */
    public readonly visible: InputSignal<boolean> = input(true);

    /**
     * Indicates whether the action is currently unavailable.
     *
     * @public
     * @readonly
     */
    public readonly disabled: InputSignal<boolean | Signal<boolean>> = input<boolean | Signal<boolean>>(false);

    /**
     * Replaces the action with a size-preserving skeleton while its feature initializes.
     *
     * @public
     * @readonly
     */
    public readonly loading: InputSignal<boolean> = input(false);

    /**
     * Optional test identifier applied to the loading skeleton.
     *
     * @public
     * @readonly
     */
    public readonly skeletonTestId: InputSignal<string> = input('');

    /**
     * Optional stable test identifier applied to the interactive action.
     *
     * @public
     * @readonly
     */
    public readonly testId: InputSignal<string> = input('');

    /**
     * Whether the action is visible, settled, enabled and its target content exists.
     *
     * @protected
     * @readonly
     */
    protected readonly canActivate: Signal<boolean> = computed(() => {
        const target = this.target();
        return this.visible() && !this.loading() && !resolveBooleanState(this.disabled()) && (target === null || this._railHost.hasContent(target));
    });

    // #endregion

    // #region Methods

    /**
     * Activates the configured target through the generic rail host.
     *
     * @protected
     * @param event - The click on the action button.
     */
    protected onActivate(event: Event): void {
        event.preventDefault();
        event.stopPropagation();

        const target = this.target();
        if (!this.canActivate() || target === null) {
            return;
        }

        this._railHost.activateContent(target);
    }

    // #endregion
}

function resolveBooleanState(value: boolean | Signal<boolean>): boolean {
    return isSignal(value) ? value() : value;
}
