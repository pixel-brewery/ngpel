// #region Imports

import type { IContentNavigationItem } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * One section of the sample article: its navigation destination and its text.
 */
export interface IArticleSection {
    /**
     * The destination the section registers with the content navigation.
     */
    readonly anchor: IContentNavigationItem;

    /**
     * The paragraphs of the section.
     */
    readonly paragraphs: ReadonlyArray<string>;

    /**
     * The identifier of a related section the text links to with a fragment link.
     */
    readonly seeAlso?: string;
}
