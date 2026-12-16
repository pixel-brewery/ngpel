// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { ContentNavigationContext, type IContentNavigationItem } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { ARTICLE_SECTIONS } from './ARTICLE_SECTIONS';
import type { ContentOrientation } from './ContentOrientation';
import type { IArticleSection } from './IArticleSection';

// #endregion

const APPENDIX_ANCHOR: IContentNavigationItem = { id: 'appendix', label: 'Appendix: contacts', level: 1 };

const ORIENTATIONS: ReadonlyArray<{ readonly value: ContentOrientation; readonly label: string }> = [
    { value: 'vertical', label: 'vertical' },
    { value: 'horizontal', label: 'horizontal' },
];

/**
 * The state of the content navigation page: the orientations of both outlines, the appendix and the destination the
 * shared context marks.
 */
@Injectable()
export class ContentNavigationPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _context = inject(ContentNavigationContext);
    private readonly _appendix = signal(false);
    private readonly _tocOrientation = signal<ContentOrientation>('vertical');
    private readonly _indicatorOrientation = signal<ContentOrientation>('vertical');
    private readonly _activeReport = computed(
        () => `activeItemId is ${this._context.activeItemId() ?? 'null'}; ${this._context.items().length} destinations are registered.`,
    );
    private readonly _setAppendixCommand = command<boolean>((value) => this._appendix.set(value));
    private readonly _selectTocOrientationCommand = command<ContentOrientation>((orientation) => this._tocOrientation.set(orientation));
    private readonly _selectIndicatorOrientationCommand = command<ContentOrientation>((orientation) => this._indicatorOrientation.set(orientation));
    private readonly _navigateCommand = command<string>((id) => this._context.navigate(id));
    private readonly _activateCommand = command<string>((id) => this._context.activate(id));

    // #endregion

    // #region Properties

    /**
     * The sections of the sample article.
     */
    public get sections(): ReadonlyArray<IArticleSection> {
        return ARTICLE_SECTIONS;
    }

    /**
     * The destination the appendix registers while it is shown.
     */
    public get appendixAnchor(): IContentNavigationItem {
        return APPENDIX_ANCHOR;
    }

    /**
     * The selectable orientations.
     */
    public get orientations(): ReadonlyArray<{ readonly value: ContentOrientation; readonly label: string }> {
        return ORIENTATIONS;
    }

    /**
     * Whether the appendix is part of the article.
     */
    public get appendix(): Signal<boolean> {
        return this._appendix.asReadonly();
    }

    /**
     * The orientation of the table of contents.
     */
    public get tocOrientation(): Signal<ContentOrientation> {
        return this._tocOrientation.asReadonly();
    }

    /**
     * The orientation of the position indicator.
     */
    public get indicatorOrientation(): Signal<ContentOrientation> {
        return this._indicatorOrientation.asReadonly();
    }

    /**
     * Describes the destination the context marks and how many destinations are registered.
     */
    public get activeReport(): Signal<string> {
        return this._activeReport;
    }

    /**
     * Shows or hides the appendix.
     */
    public get setAppendixCommand(): Command<boolean> {
        return this._setAppendixCommand;
    }

    /**
     * Chooses the orientation of the table of contents.
     */
    public get selectTocOrientationCommand(): Command<ContentOrientation> {
        return this._selectTocOrientationCommand;
    }

    /**
     * Chooses the orientation of the position indicator.
     */
    public get selectIndicatorOrientationCommand(): Command<ContentOrientation> {
        return this._selectIndicatorOrientationCommand;
    }

    /**
     * Scrolls to a destination through the shared context.
     */
    public get navigateCommand(): Command<string> {
        return this._navigateCommand;
    }

    /**
     * Marks a destination through the shared context without scrolling.
     */
    public get activateCommand(): Command<string> {
        return this._activateCommand;
    }

    // #endregion
}
