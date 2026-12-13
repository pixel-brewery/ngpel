// #region Imports

import { computed, Directive, DOCUMENT, inject, input, type InputSignal, type Signal, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { ContentNavigationContext } from './ContentNavigationContext';

// #endregion

/**
 * Builds a same-document fragment link without losing the active application route.
 *
 * A bare `href="#section"` would resolve against the document root and drop the route the user is
 * on, so the directive rebuilds the link from the current path and query and only replaces the
 * fragment. Clicking it activates the outline entry immediately, while the browser's own fragment
 * navigation does the scrolling. The link follows every completed router navigation, so a route
 * component the router reuses for another path or query still links to the current one.
 *
 * @public
 *
 * @example
 * ```html
 * <a ngpContentFragmentLink="billing">Billing</a>
 * ```
 */
@Directive({
    selector: 'a[ngpContentFragmentLink]',
    host: {
        '[attr.href]': 'href()',
        '(click)': 'onClick()',
    },
})
export class ContentFragmentLinkDirective {
    // #region Fields

    private readonly _context = inject(ContentNavigationContext);
    private readonly _document = inject(DOCUMENT);
    private readonly _navigations = signal(0);
    private readonly _href = computed(() => {
        // `location` is not reactive: the navigation count makes the link follow the router.
        this._navigations();
        const location = this._document.location;

        return `${location.pathname}${location.search}#${this.fragmentId().trim()}`;
    });

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `{@link ContentFragmentLinkDirective}` class and follows the
     * router's completed navigations when the application has a router.
     *
     * @public
     */
    public constructor() {
        inject(Router, { optional: true })
            ?.events.pipe(takeUntilDestroyed())
            .subscribe((event) => {
                if (event instanceof NavigationEnd) {
                    this._navigations.update((count) => count + 1);
                }
            });
    }

    // #endregion

    // #region Properties

    /**
     * Identifier of the registered destination. Without one the link points at the current route
     * with an empty fragment, which is what a bare marker attribute means.
     *
     * @public
     * @readonly
     */
    public readonly fragmentId: InputSignal<string> = input('', { alias: 'ngpContentFragmentLink' });

    /**
     * Route-preserving link exposed to the host binding.
     *
     * @protected
     * @readonly
     */
    protected get href(): Signal<string> {
        return this._href;
    }

    // #endregion

    // #region Methods

    /**
     * Updates the active outline immediately, while native fragment navigation scrolls the page.
     *
     * @protected
     */
    protected onClick(): void {
        this._context.activate(this.fragmentId());
    }

    // #endregion
}
