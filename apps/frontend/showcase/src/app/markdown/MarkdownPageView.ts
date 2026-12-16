// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CodeEditorComponent } from '@pixel-brewery/mosaik-elements-angular/components/code-editor';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MarkdownComponent, MarkdownPreviewDirective } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { HostValueDirective } from '../shared/HostValueDirective';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { MarkdownPageViewPresenter } from './MarkdownPageViewPresenter';

// #endregion

/**
 * `ngp-markdown` and the `ngpMarkdownPreview` directive, one section per use case:
 *
 * - a Mosaik code editor whose preview renders through the safe Markdown renderer;
 * - the rendered document with its presets, the inline mode, line breaks, the standard-only dialect and a link resolver;
 * - the standard HTML and the escaped text the component derives from the same source.
 */
@Component({
    selector: 'app-markdown-page',
    templateUrl: './MarkdownPageView.html',
    styleUrl: './MarkdownPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CodeEditorComponent,
        DemoPageComponent,
        DemoSectionComponent,
        HostValueDirective,
        MarkdownComponent,
        MarkdownPreviewDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(MarkdownPageViewPresenter)],
})
export class MarkdownPageView extends View<MarkdownPageViewPresenter> {}
