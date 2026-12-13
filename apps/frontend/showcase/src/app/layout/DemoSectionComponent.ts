// #region Imports

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';

// #endregion

/**
 * One numbered use case of a demo page: its title, its controls and the live example.
 *
 * @remarks
 * Project the controls with the `appDemoControls` attribute; everything else is the example itself.
 */
@Component({
    selector: 'app-demo-section',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TextComponent],
    styles: ':host { display: block; min-width: 0; }',
    template: `
        <section class="flex min-w-0 flex-col gap-4">
            <div class="flex min-w-0 flex-col gap-1">
                <h2 class="typography-headline6">{{ heading() }}</h2>
                @if (description()) {
                    <mosaik-text [text]="description()" [wrap]="true" [readonly]="true" />
                }
            </div>
            <div class="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 empty:hidden"><ng-content select="[appDemoControls]" /></div>
            <ng-content />
        </section>
    `,
})
export class DemoSectionComponent {
    // #region Properties

    /**
     * The numbered title of the use case.
     */
    public readonly heading = input.required<string>();

    /**
     * What the use case shows and how to try it.
     */
    public readonly description = input<string>('');

    // #endregion
}
