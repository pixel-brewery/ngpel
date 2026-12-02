// #region Imports

import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, input, type InputSignal } from '@angular/core';
import { BadgeComponent, IconNameDirective, MenuItemComponent, TooltipDirective } from '@pixel-brewery/mosaik-elements-angular';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import type { ChangeEffect, Variant } from '@pixel-brewery/mosaik-elements-foundation';
import { NavDirective } from '../../directives/nav/NavDirective';

// #endregion

/**
 * Application navigation item backed by a Mosaik menu item.
 *
 * The compact state removes only the visual label. The accessible name remains
 * attached to the interactive Mosaik element and is also exposed as a tooltip.
 *
 * @public
 */
@Component({
    selector: 'ngp-navigation-menu-item',
    imports: [BadgeComponent, MenuItemComponent, NavDirective, TooltipDirective, IconNameDirective],
    template: `
        <div part="root" class="w-full" role="none">
            <mosaik-menu-item
                force-close="true"
                [attr.test-id]="item().key"
                [ngpNav]="item()"
                [label]="compact() ? '' : label()"
                [attr.aria-label]="label()"
                [menuMode]="menuMode()"
                [mosaikTooltip]="compact() ? label() : ''"
                [mosaikTooltipDisabled]="!compact()"
                [mosaikTooltipPlacement]="'right'"
                [iconName]="item().icon"
                [progress]="progress()"
            >
                <span slot="end" class="flex min-w-0 items-center" [class.hidden]="compact()">
                    @if (badgeLabel(); as text) {
                        <mosaik-badge part="badge" size="small" [label]="text" [variant]="badgeVariant()" [changeEffect]="badgeEffect()" />
                    }
                    <ng-content select="[ngpNavigationItemEnd]" />
                </span>
                @if (compact()) {
                    <span slot="label" class="sr-only">{{ label() }}</span>
                } @else {
                    <ng-content />
                }
            </mosaik-menu-item>
        </div>
    `,
    styles: `
        :host {
            display: block;
            width: 100%;
            min-width: 0;
        }

        // The label comes in when the navigation expands; the theme sets the pace. An application may override it.
        mosaik-menu-item::part(content) {
            animation: ngp-navigation-label-enter var(--ngp-navigation-label-duration, var(--mosaik-duration-short))
                var(--ngp-navigation-label-easing, var(--mosaik-motion-effect, ease-out)) backwards;
        }

        @keyframes ngp-navigation-label-enter {
            from {
                opacity: 0;
                translate: calc(var(--mosaik-layout-space) * -1) 0;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            mosaik-menu-item::part(content) {
                animation: none;
            }
        }

        mosaik-menu-item {
            &:not([is-active]) {
                --menu-item-background-color: var(--mosaik-scheme-transparent);
            }

            &[is-active] {
                --menu-item-foreground-color: var(--mosaik-color-primary-500);

                mosaik-icon {
                    // --icon-background-color: var(--mosaik-color-primary-600);
                    // --icon-border-color: var(--mosaik-color-primary-700);
                    --icon-foreground-color: var(--mosaik-color-primary-500);
                }
            }
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationMenuItemComponent {
    // #region Fields

    private readonly _elementRef: ElementRef<HTMLElement> = inject(ElementRef);

    // #endregion

    // #region Properties

    /**
     * Element reference used by contextual hover actions.
     *
     * @public
     * @readonly
     */
    public get elementRef(): ElementRef<HTMLElement> {
        return this._elementRef;
    }

    /**
     * Whether the item is displayed without a visual label.
     *
     * @public
     * @readonly
     */
    public readonly compact: InputSignal<boolean> = input<boolean>(false);

    /**
     * Navigation item executed by the underlying navigation directive.
     *
     * @public
     * @readonly
     */
    public readonly item: InputSignal<INavItem> = input.required<INavItem>();

    /**
     * Already translated visual and accessible label.
     *
     * @public
     * @readonly
     */
    public readonly label: InputSignal<string> = input.required<string>();

    /**
     * Number or short text shown at the end of the item. Nothing is shown without it.
     *
     * @public
     * @readonly
     */
    public readonly badge: InputSignal<number | string | null> = input<number | string | null>(null);

    /**
     * Color of the badge.
     *
     * @public
     * @readonly
     */
    public readonly badgeVariant: InputSignal<Variant> = input<Variant>('primary');

    /**
     * How the badge moves from one value to the next. Digits roll by default, as the theme allows.
     *
     * @public
     * @readonly
     */
    public readonly badgeEffect: InputSignal<ChangeEffect> = input<ChangeEffect>('roll');

    /**
     * Progress of the item from 0 to 1, shown as a fill behind its content. No fill is shown without it.
     *
     * @public
     * @readonly
     */
    public readonly progress: InputSignal<number | null> = input<number | null>(null);

    /**
     * Enables Mosaik's inline submenu behavior for expanded parent items.
     *
     * @public
     * @readonly
     */
    public readonly menuMode: InputSignal<'inline' | undefined> = input<'inline'>();

    protected readonly badgeLabel = computed(() => this.badge()?.toString() || null);

    // #endregion
}
