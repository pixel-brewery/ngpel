// #region Imports

import { Injectable, signal, type Signal } from '@angular/core';
import type { IExpandableMultilineConfiguration } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { WidthSourceShape } from './WidthSourceShape';

// #endregion

type BoundaryHeight = 'compact' | 'tall';

const SAMPLE_STEPS = [
    '1. Open the spring release board.',
    '2. Filter by the label "Design".',
    '3. Drag the first card into the Done column.',
    '4. Reload the page.',
].join('\n');

const HEIGHTS: ReadonlyArray<{ readonly value: BoundaryHeight; readonly label: string }> = [
    { value: 'compact', label: 'Compact panel' },
    { value: 'tall', label: 'Tall panel' },
];

const SOURCE_SHAPES: ReadonlyArray<{ readonly value: WidthSourceShape; readonly label: string }> = [
    { value: 'element', label: 'Element' },
    { value: 'element-ref', label: 'ElementRef' },
    { value: 'component', label: 'Object with elementRef' },
    { value: 'none', label: 'None' },
];

const VIEWS: ReadonlyArray<string> = ['Board', 'List', 'Timeline'];

const SUMMARY_LABELS: IExpandableMultilineConfiguration = { expandLabel: 'Expand the summary', collapseLabel: 'Collapse the summary' };
const STEPS_LABELS: IExpandableMultilineConfiguration = { expandLabel: 'Expand the steps', collapseLabel: 'Collapse the steps' };
const EXPECTED_LABELS: IExpandableMultilineConfiguration = { expandLabel: 'Expand the expected result', collapseLabel: 'Collapse the expected result' };
const COMMENT_LABELS: IExpandableMultilineConfiguration = { expandLabel: 'Expand the comment', collapseLabel: 'Collapse the comment' };

/**
 * The state of the multi-line page: the height of the boundary panel and the toolbar whose trailing slot matches the
 * width of its leading slot.
 */
@Injectable()
export class MultilinePageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _height = signal<BoundaryHeight>('compact');
    private readonly _sourceShape = signal<WidthSourceShape>('element');
    private readonly _longTitle = signal(false);
    private readonly _activeView = signal('Board');
    private readonly _selectHeightCommand = command<BoundaryHeight>((height) => this._height.set(height));
    private readonly _selectSourceShapeCommand = command<WidthSourceShape>((shape) => this._sourceShape.set(shape));
    private readonly _setLongTitleCommand = command<boolean>((longTitle) => this._longTitle.set(longTitle));
    private readonly _selectViewCommand = command<string>((view) => this._activeView.set(view));

    // #endregion

    // #region Properties

    /**
     * The selectable boundary heights.
     */
    public get heights(): ReadonlyArray<{ readonly value: BoundaryHeight; readonly label: string }> {
        return HEIGHTS;
    }

    /**
     * The height of the boundary panel.
     */
    public get height(): Signal<BoundaryHeight> {
        return this._height.asReadonly();
    }

    /**
     * The prefilled steps of the second field.
     */
    public get sampleSteps(): string {
        return SAMPLE_STEPS;
    }

    /**
     * The action labels of the summary field.
     */
    public get summaryLabels(): IExpandableMultilineConfiguration {
        return SUMMARY_LABELS;
    }

    /**
     * The action labels of the steps field.
     */
    public get stepsLabels(): IExpandableMultilineConfiguration {
        return STEPS_LABELS;
    }

    /**
     * The action labels of the expected result field.
     */
    public get expectedLabels(): IExpandableMultilineConfiguration {
        return EXPECTED_LABELS;
    }

    /**
     * The action labels of the field without a boundary.
     */
    public get commentLabels(): IExpandableMultilineConfiguration {
        return COMMENT_LABELS;
    }

    /**
     * The selectable shapes in which the width source is passed.
     */
    public get sourceShapes(): ReadonlyArray<{ readonly value: WidthSourceShape; readonly label: string }> {
        return SOURCE_SHAPES;
    }

    /**
     * How the width source is passed.
     */
    public get sourceShape(): Signal<WidthSourceShape> {
        return this._sourceShape.asReadonly();
    }

    /**
     * Whether the leading slot shows a long title.
     */
    public get longTitle(): Signal<boolean> {
        return this._longTitle.asReadonly();
    }

    /**
     * The views of the toolbar switcher.
     */
    public get views(): ReadonlyArray<string> {
        return VIEWS;
    }

    /**
     * The active view of the toolbar switcher.
     */
    public get activeView(): Signal<string> {
        return this._activeView.asReadonly();
    }

    /**
     * Chooses the height of the boundary panel.
     */
    public get selectHeightCommand(): Command<BoundaryHeight> {
        return this._selectHeightCommand;
    }

    /**
     * Chooses how the width source is passed.
     */
    public get selectSourceShapeCommand(): Command<WidthSourceShape> {
        return this._selectSourceShapeCommand;
    }

    /**
     * Shows the long or the short project title in the leading slot.
     */
    public get setLongTitleCommand(): Command<boolean> {
        return this._setLongTitleCommand;
    }

    /**
     * Activates a view of the toolbar switcher.
     */
    public get selectViewCommand(): Command<string> {
        return this._selectViewCommand;
    }

    // #endregion
}
