import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import type { IMarkdownSample } from './IMarkdownSample';
import { MARKDOWN_SAMPLES } from './MARKDOWN_SAMPLES';
import { MarkdownPageViewPresenter } from './MarkdownPageViewPresenter';

function setup(): MarkdownPageViewPresenter {
    TestBed.configureTestingModule({ providers: [MarkdownPageViewPresenter] });
    return TestBed.inject(MarkdownPageViewPresenter);
}

describe('MarkdownPageViewPresenter', () => {
    it('loads a sample into the editor and the rendered document', () => {
        // arrange
        const presenter = setup();
        const sample = MARKDOWN_SAMPLES[1] as IMarkdownSample;

        // act
        presenter.selectSampleCommand.execute(sample.id);

        // assert
        expect([presenter.sampleId(), presenter.editorValue(), presenter.source()]).toEqual([sample.id, sample.source, sample.source]);
    });

    it('ignores an unknown sample', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectSampleCommand.execute('missing');

        // assert
        expect(presenter.sampleId()).toBe(MARKDOWN_SAMPLES[0]?.id);
    });

    it('takes over typed text without rewriting the editor value', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.changeSourceCommand.execute('# Title\nText');

        // assert
        expect([presenter.source(), presenter.editorValue(), presenter.sourceSummary()]).toEqual([
            '# Title\nText',
            MARKDOWN_SAMPLES[0]?.source,
            'The editor holds 12 characters on 2 lines; the second section renders the same source.',
        ]);
    });

    it('routes the published guide, keeps other documents inert and passes web addresses through', () => {
        // arrange
        const presenter = setup();
        const resolve = presenter.linkResolver();

        // act
        const resolved = ['guide.md', 'draft.md', 'https://example.com'].map((href) => resolve?.(href));

        // assert
        expect(resolved).toEqual(['/markdown#guide', null, 'https://example.com']);
    });

    it('drops the link resolver when links are not resolved', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setResolveLinksCommand.execute(false);

        // assert
        expect([presenter.linkResolver(), presenter.linkSummary()]).toEqual([
            null,
            'Without a linkResolver every safe destination renders as a link as written.',
        ]);
    });
});
