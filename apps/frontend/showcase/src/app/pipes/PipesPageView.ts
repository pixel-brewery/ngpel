// #region Imports

import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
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
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PipesPageViewPresenter } from './PipesPageViewPresenter';
import { TextInputDirective } from './TextInputDirective';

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
    templateUrl: './PipesPageView.html',
    styleUrl: './PipesPageView.scss',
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
        TextInputDirective,
        TruncateStartPipe,
        ...TABLE_COMPONENTS,
    ],
    providers: [provideViewPresenter(PipesPageViewPresenter)],
})
export class PipesPageView extends View<PipesPageViewPresenter> {}
