// #region Imports

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';

// #endregion

/**
 * The frame of a demo page: its title, what it demonstrates and its numbered sections.
 */
@Component({
    selector: 'app-demo-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TextComponent],
    styles: ':host { display: block; min-width: 0; }',
    template: `
        <article class="flex w-full max-w-[960px] min-w-0 flex-col gap-10 p-6">
            <header class="flex min-w-0 flex-col gap-2">
                <h1 class="typography-headline4">{{ heading() }}</h1>
                <mosaik-text [text]="description()" [wrap]="true" />
            </header>
            <ng-content />
        </article>
    `,
})
export class DemoPageComponent {
    // #region Properties

    /**
     * The page title, usually the name of the presented building block.
     */
    public readonly heading = input.required<string>();

    /**
     * What the page demonstrates.
     */
    public readonly description = input.required<string>();

    // #endregion
}
