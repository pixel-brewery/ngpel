// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import { ARTICLE_SECTIONS } from './ARTICLE_SECTIONS';

// #endregion

const LABELS = new Map(ARTICLE_SECTIONS.map((section) => [section.anchor.id, section.anchor.label]));

/**
 * Resolves the label of a destination of the sample article.
 */
@Pipe({ name: 'appArticleSectionLabel' })
export class ArticleSectionLabelPipe implements PipeTransform {
    // #region Methods

    /**
     * Returns the label of a destination.
     *
     * @param id - The destination identifier.
     * @returns The label, or the identifier when the destination is unknown.
     */
    public transform(id: string): string {
        return LABELS.get(id) ?? id;
    }

    // #endregion
}
