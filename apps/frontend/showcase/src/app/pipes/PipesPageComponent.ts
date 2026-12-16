// #region Imports

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CodeComponent } from '@pixel-brewery/mosaik-elements-angular/components/code';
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
import { BytesPipe, CompactTextPipe, InitialsPipe, MailPipe, MapsPipe, NotAvailablePipe, TelPipe, TruncateStartPipe } from '@pixel-brewery/ngpel-ui';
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
 * - numbers, links and media URLs on fixed samples.
 */
@Component({
    selector: 'app-pipes-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        BytesPipe,
        CodeComponent,
        CompactTextPipe,
        DemoPageComponent,
        DemoSectionComponent,
        InitialsPipe,
        JsonPipe,
        MailPipe,
        MapsPipe,
        MediaUrlPipe,
        NotAvailablePipe,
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

            <app-demo-section heading="2. Numbers">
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
                heading="4. Media URLs"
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

    // #endregion

    // #region Methods

    /**
     * Takes over the sample text the person typed.
     */
    protected onSampleInput(event: Event): void {
        const value = (event.target as { value?: unknown } | null)?.value;
        this.sample.set(typeof value === 'string' ? value : '');
    }

    // #endregion
}
