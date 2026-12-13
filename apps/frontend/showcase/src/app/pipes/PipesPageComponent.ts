// #region Imports

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, type Signal, signal } from '@angular/core';
import { CodeComponent } from '@pixel-brewery/mosaik-elements-angular/components/code';
import { ColorSwatchComponent } from '@pixel-brewery/mosaik-elements-angular/components/color-swatch';
import {
    TableBodyCellComponent,
    TableBodyComponent,
    TableBodyRowComponent,
    TableComponent,
    TableHeaderCellComponent,
    TableHeaderComponent,
    TableHeaderRowComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/table';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { MediaUrlPipe } from '@pixel-brewery/ngpel-core/browser';
import {
    BooleanPipe,
    BytesPipe,
    ChunkPipe,
    CompactTextPipe,
    HashBrushBackgroundPipe,
    HashBrushForegroundPipe,
    InitialsPipe,
    LookupPipe,
    MailPipe,
    MapsPipe,
    NotAvailablePipe,
    SignalPipe,
    TelPipe,
    TruncateStartPipe,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

const TABLE_COMPONENTS = [
    TableBodyCellComponent,
    TableBodyComponent,
    TableBodyRowComponent,
    TableComponent,
    TableHeaderCellComponent,
    TableHeaderComponent,
    TableHeaderRowComponent,
];

/**
 * Every display pipe of ngpel, evaluated live, one section per group:
 *
 * - text pipes on an editable sample text;
 * - numbers and collections, links, logic, generated colors and media URLs on fixed samples.
 */
@Component({
    selector: 'app-pipes-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        BooleanPipe,
        BytesPipe,
        ChunkPipe,
        CodeComponent,
        ColorSwatchComponent,
        CompactTextPipe,
        DemoPageComponent,
        DemoSectionComponent,
        HashBrushBackgroundPipe,
        HashBrushForegroundPipe,
        InitialsPipe,
        JsonPipe,
        LookupPipe,
        MailPipe,
        MapsPipe,
        MediaUrlPipe,
        NotAvailablePipe,
        SignalPipe,
        TelPipe,
        TextBoxComponent,
        TruncateStartPipe,
        ...TABLE_COMPONENTS,
    ],
    template: `
        <app-demo-page
            heading="Pipes"
            description="The display pipes of ngpel, evaluated live in this page's templates. Each row shows the expression and its result."
        >
            <app-demo-section heading="1. Text" description="Edit the sample text to see the text pipes react.">
                <mosaik-textbox appDemoControls class="w-full max-w-md" label="Sample text" [value]="sample()" (input)="onSampleInput($event)" />
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Expression" />
                            <mosaik-table-header-cell text="Result" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="sample | ngpInitials" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="sample() | ngpInitials" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="sample | ngpTruncateStart: 12" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="sample() | ngpTruncateStart: 12" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'**Bold** _markdown_ text' | ngpCompactText" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'**Bold** _markdown_ text' | ngpCompactText" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="sample | ngpNotAvailable" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="sample() | ngpNotAvailable" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="null | ngpNotAvailable" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="null | ngpNotAvailable" />
                        </mosaik-table-body-row>
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>

            <app-demo-section heading="2. Numbers and collections">
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Expression" />
                            <mosaik-table-header-cell text="Result" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="512 | ngpBytes" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="512 | ngpBytes" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="2048 | ngpBytes" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="2048 | ngpBytes" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="5242880 | ngpBytes: 'de'" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="5242880 | ngpBytes: 'de'" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="[1, 2, 3, 4, 5] | ngpChunk: 2" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="numbers | ngpChunk: 2 | json" />
                        </mosaik-table-body-row>
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>

            <app-demo-section
                heading="3. Links"
                description="The link pipes build the href of a mail, phone or maps link, or return null for an unusable value."
            >
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Expression" />
                            <mosaik-table-header-cell text="Result" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'ada@example.com' | ngpMail" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'ada@example.com' | ngpMail | json" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'+49 30 1234 567' | ngpTel" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'+49 30 1234 567' | ngpTel | json" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'Alexanderplatz 1, Berlin' | ngpMaps" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'Alexanderplatz 1, Berlin' | ngpMaps | json" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'not a mail address' | ngpMail" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'not a mail address' | ngpMail | json" />
                        </mosaik-table-body-row>
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>

            <app-demo-section
                heading="4. Logic and signals"
                description="ngpSignal turns a plain value into a signal for inputs that expect one and updates it whenever the value changes; type in the sample text above to see it follow."
            >
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Expression" />
                            <mosaik-table-header-cell text="Result" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="true | ngpBoolean: 'Published' : 'Draft'" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="true | ngpBoolean: 'Published' : 'Draft'" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'paused' | ngpLookup: statusLabels : 'Unknown'" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'paused' | ngpLookup: statusLabels : 'Unknown'" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'deleted' | ngpLookup: statusLabels : 'Unknown'" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'deleted' | ngpLookup: statusLabels : 'Unknown'" />
                        </mosaik-table-body-row>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="read(sample() | ngpSignal)" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="read(sample() | ngpSignal)" />
                        </mosaik-table-body-row>
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>

            <app-demo-section
                heading="5. Generated colors"
                description="The same text always yields the same background; the foreground pipe picks black or white text for it."
            >
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Text" />
                            <mosaik-table-header-cell text="ngpHashBrushBackground" />
                            <mosaik-table-header-cell text="ngpHashBrushForeground" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        @for (name of names; track name) {
                            @let background = name | ngpHashBrushBackground;
                            @let foreground = background | ngpHashBrushForeground;
                            <mosaik-table-body-row>
                                <mosaik-table-body-cell [text]="name" />
                                <mosaik-table-body-cell>
                                    <div class="flex items-center gap-2">
                                        <mosaik-color-swatch [value]="background" [readonly]="true" />
                                        <mosaik-code [text]="background" />
                                    </div>
                                </mosaik-table-body-cell>
                                <mosaik-table-body-cell>
                                    <div class="flex items-center gap-2">
                                        <mosaik-color-swatch [value]="foreground" [readonly]="true" />
                                        <mosaik-code [text]="foreground" />
                                    </div>
                                </mosaik-table-body-cell>
                            </mosaik-table-body-row>
                        }
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>

            <app-demo-section
                heading="6. Media URLs"
                description="Without configuration ngpMediaUrl passes a URL through; an application registers its media origin to resolve relative paths."
            >
                <mosaik-table>
                    <mosaik-table-header>
                        <mosaik-table-header-row>
                            <mosaik-table-header-cell text="Expression" />
                            <mosaik-table-header-cell text="Result" />
                        </mosaik-table-header-row>
                    </mosaik-table-header>
                    <mosaik-table-body>
                        <mosaik-table-body-row>
                            <mosaik-table-body-cell><mosaik-code text="'/media/avatar.png' | ngpMediaUrl" /></mosaik-table-body-cell>
                            <mosaik-table-body-cell [text]="'/media/avatar.png' | ngpMediaUrl" />
                        </mosaik-table-body-row>
                    </mosaik-table-body>
                </mosaik-table>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class PipesPageComponent {
    // #region Properties

    /**
     * The editable sample text of the text pipes.
     */
    protected readonly sample = signal('Katherine Johnson');

    /**
     * The sample collection of the chunk pipe.
     */
    protected readonly numbers: ReadonlyArray<number> = [1, 2, 3, 4, 5];

    /**
     * The sample table of the lookup pipe.
     */
    protected readonly statusLabels: Readonly<Record<string, string>> = { active: 'Active', paused: 'Paused' };

    /**
     * The sample texts of the color pipes.
     */
    protected readonly names: ReadonlyArray<string> = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Margaret Hamilton'];

    // #endregion

    // #region Methods

    /**
     * Reads the signal the signal pipe made of the sample text, as an API that takes a signal would.
     */
    protected read(source: Signal<string>): string {
        return source();
    }

    /**
     * Takes over the sample text the person typed.
     */
    protected onSampleInput(event: Event): void {
        const value = (event.target as { value?: unknown } | null)?.value;
        this.sample.set(typeof value === 'string' ? value : '');
    }

    // #endregion
}
