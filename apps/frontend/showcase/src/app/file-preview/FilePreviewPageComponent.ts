// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FileBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/file-box';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ThumbnailComponent } from '@pixel-brewery/mosaik-elements-angular/components/thumbnail';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { BytesPipe, FilePreviewPipe } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { SAMPLE_FILES } from './SAMPLE_FILES';

// #endregion

const NO_FILE = 'none';

/**
 * The `ngpFilePreview` pipe, one section per use case:
 *
 * - files generated in code (a text note, a JSON file and an SVG picture) as thumbnails in every size and fit;
 * - files the person picks with a Mosaik file box;
 * - one thumbnail whose file is replaced or removed, which revokes the previous object URL.
 */
@Component({
    selector: 'app-file-preview-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        BytesPipe,
        DemoPageComponent,
        DemoSectionComponent,
        FileBoxComponent,
        FilePreviewPipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ThumbnailComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="File preview"
            description="ngpFilePreview turns a browser File into a Mosaik thumbnail preview. Pictures, videos and audio get an object URL the pipe releases again; every other file gets the generic document thumbnail."
        >
            <app-demo-section
                heading="1. Generated files"
                description="Three files created in code. The SVG picture previews as an image; the text note and the JSON file have no media preview and show the document thumbnail. Choose the size and how a picture fills the thumbnail."
            >
                <mosaik-segment appDemoControls aria-label="Thumbnail size">
                    @for (option of sizes; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="size() === option" (checked)="size.set(option)" />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Fit">
                    @for (option of fits; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="fit() === option" (checked)="fit.set(option)" />
                    }
                </mosaik-segment>
                <div class="flex min-w-0 flex-col gap-3">
                    @for (file of sampleFiles; track file.name) {
                        <div class="flex min-w-0 items-center gap-4">
                            <mosaik-thumbnail [preview]="file | ngpFilePreview" [size]="size()" [fit]="fit()" />
                            <div class="flex min-w-0 flex-col">
                                <mosaik-text [text]="file.name" [truncate]="true" />
                                <mosaik-text [text]="file.type + ' · ' + (file.size | ngpBytes)" [readonly]="true" [truncate]="true" />
                            </div>
                        </div>
                    }
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Files you pick"
                description="Choose files from your computer. Each picked file gets its own thumbnail; nothing leaves the browser. Images only narrows the file dialog to pictures."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Images only"
                    [isChecked]="imagesOnly()"
                    (checked)="imagesOnly.set(true)"
                    (unchecked)="imagesOnly.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Multiple"
                    [isChecked]="multiple()"
                    (checked)="multiple.set(true)"
                    (unchecked)="multiple.set(false)"
                />
                <mosaik-filebox
                    class="w-full max-w-md"
                    label="Files"
                    placeholder="Choose files to preview"
                    [accept]="accept()"
                    [multiple]="multiple()"
                    [isClearable]="true"
                    (filesSelected)="pickedFiles.set($event.files)"
                    (cleared)="pickedFiles.set([])"
                />
                @if (pickedFiles().length > 0) {
                    <div class="flex min-w-0 flex-wrap gap-4">
                        @for (file of pickedFiles(); track $index) {
                            <div class="flex w-40 min-w-0 flex-col items-center gap-2">
                                <mosaik-thumbnail [preview]="file | ngpFilePreview" size="giant" fit="cover" />
                                <mosaik-text [text]="file.name" [truncate]="true" />
                                <mosaik-text [text]="file.size | ngpBytes" [readonly]="true" />
                            </div>
                        }
                    </div>
                }
                <mosaik-text [text]="pickedSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="3. Replacing and removing the file"
                description="One thumbnail with a changing file. Each new file releases the object URL of the previous picture; without a file the pipe returns the document thumbnail."
            >
                <mosaik-segment appDemoControls aria-label="File">
                    @for (file of sampleFiles; track file.name) {
                        <mosaik-segment-item
                            [label]="file.name"
                            [value]="file.name"
                            [isChecked]="selectedName() === file.name"
                            (checked)="selectedName.set(file.name)"
                        />
                    }
                    <mosaik-segment-item label="No file" [value]="noFile" [isChecked]="selectedName() === noFile" (checked)="selectedName.set(noFile)" />
                </mosaik-segment>
                <div class="flex min-w-0 items-center gap-4">
                    <mosaik-thumbnail [preview]="selectedFile() | ngpFilePreview" size="giant" fit="contain" />
                    <mosaik-text [text]="selectedSummary()" [readonly]="true" [wrap]="true" />
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class FilePreviewPageComponent {
    // #region Properties

    /**
     * The files generated in code.
     */
    protected readonly sampleFiles = SAMPLE_FILES;

    /**
     * The key of the "no file" option.
     */
    protected readonly noFile = NO_FILE;

    /**
     * The selectable thumbnail sizes.
     */
    protected readonly sizes: ReadonlyArray<'tiny' | 'small' | 'medium' | 'large' | 'giant'> = ['tiny', 'small', 'medium', 'large', 'giant'];

    /**
     * The selectable ways a picture fills its thumbnail.
     */
    protected readonly fits: ReadonlyArray<'cover' | 'contain' | 'fill'> = ['cover', 'contain', 'fill'];

    /**
     * The size of the thumbnails of the first section.
     */
    protected readonly size = signal<'tiny' | 'small' | 'medium' | 'large' | 'giant'>('large');

    /**
     * How a picture fills the thumbnails of the first section.
     */
    protected readonly fit = signal<'cover' | 'contain' | 'fill'>('cover');

    /**
     * Whether the file box accepts pictures only.
     */
    protected readonly imagesOnly = signal(false);

    /**
     * Whether the file box accepts several files.
     */
    protected readonly multiple = signal(true);

    /**
     * The file types the file box offers: pictures only, or every type.
     */
    protected readonly accept = computed<Array<string>>(() => (this.imagesOnly() ? ['image/*'] : []));

    /**
     * The files the person picked last.
     */
    protected readonly pickedFiles = signal<ReadonlyArray<File>>([]);

    /**
     * The name of the file the third section shows, or the "no file" key.
     */
    protected readonly selectedName = signal(SAMPLE_FILES[2]?.name ?? NO_FILE);

    /**
     * The file the third section shows.
     */
    protected readonly selectedFile = computed(() => SAMPLE_FILES.find((file) => file.name === this.selectedName()) ?? null);

    /**
     * Describes the files the file box reported.
     */
    protected readonly pickedSummary = computed(() => {
        const files = this.pickedFiles();
        return files.length > 0
            ? `filesSelected reported ${files.length} file${files.length === 1 ? '' : 's'}: ${files.map((file) => file.name).join(', ')}.`
            : 'No files picked yet.';
    });

    /**
     * Describes the file of the third section.
     */
    protected readonly selectedSummary = computed(() => {
        const file = this.selectedFile();
        return file ? `${file.name} (${file.type})` : 'null: the pipe returns the generic document thumbnail.';
    });

    // #endregion
}
