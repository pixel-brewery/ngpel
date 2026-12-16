// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { ViewportClearanceService, type IFloatingHostPosition } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMinimumSize } from './IMinimumSize';
import { PlacementDrawerOpener } from './PlacementDrawerOpener';

// #endregion

const INITIAL_POSITION: IFloatingHostPosition = { x: 120, y: 160, width: 360, height: 420 };
const SURFACE_GAP = 16;

const MINIMUM_SIZES: ReadonlyArray<IMinimumSize> = [
    { label: 'Minimum 240 × 200', width: 240, height: 200 },
    { label: 'Minimum 320 × 400', width: 320, height: 400 },
];

/**
 * The state of the placement page: the floating panel, the viewport reservations around the floating badge and the
 * drawers with an exterior preview.
 */
@Injectable()
export class PlacementPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _clearance = inject(ViewportClearanceService);
    private readonly _drawerOpener = inject(PlacementDrawerOpener);
    private readonly _lastPosition = signal<IFloatingHostPosition | null>(null);
    private readonly _hostVisible = signal(false);
    private readonly _resizable = signal(true);
    private readonly _position = signal<IFloatingHostPosition>(INITIAL_POSITION);
    private readonly _minimumSize = signal<IMinimumSize>(MINIMUM_SIZES[1] ?? { label: '', width: 320, height: 400 });
    private readonly _surfaceVisible = signal(true);
    private readonly _panelVisible = signal(false);
    private readonly _panelCollapsed = signal(false);
    private readonly _dockVisible = signal(false);
    private readonly _denseContent = signal(false);
    private readonly _assistantClicks = signal(0);
    private readonly _drawerReport = signal('No drawer has been opened yet.');
    private readonly _positionText = computed(() => describe(this._position()));
    private readonly _positionReport = computed(() => {
        const position = this._lastPosition();
        return position === null ? 'positionChange has not reported yet.' : `positionChange reported ${describe(position)}.`;
    });
    private readonly _surfaceRight = computed(() => this._clearance.right() + SURFACE_GAP);
    private readonly _surfaceBottom = computed(() => this._clearance.bottom() + SURFACE_GAP);
    private readonly _clearanceReport = computed(
        () =>
            `Reserved: right ${this._clearance.right()} px, bottom ${this._clearance.bottom()} px; blocked is ${this._clearance.blocked()}. ` +
            `The badge was clicked ${this._assistantClicks()} times.`,
    );
    private _releaseBlock: (() => void) | null = null;
    private readonly _setHostVisibleCommand = command<boolean>((value) => this._hostVisible.set(value));
    private readonly _closePanelCommand = command<void>(() => this._hostVisible.set(false));
    private readonly _setResizableCommand = command<boolean>((value) => this._resizable.set(value));
    private readonly _selectMinimumSizeCommand = command<IMinimumSize>((value) => this._minimumSize.set(value));
    private readonly _resetPositionCommand = command<void>(() => this._position.set(INITIAL_POSITION));
    private readonly _changePositionCommand = command<IFloatingHostPosition>((position) => this.onExecuteChangePositionCommand(position));
    private readonly _setSurfaceVisibleCommand = command<boolean>((value) => this._surfaceVisible.set(value));
    private readonly _setPanelVisibleCommand = command<boolean>((value) => this._panelVisible.set(value));
    private readonly _setPanelCollapsedCommand = command<boolean>((value) => this._panelCollapsed.set(value));
    private readonly _setDockVisibleCommand = command<boolean>((value) => this._dockVisible.set(value));
    private readonly _setDenseContentCommand = command<boolean>((dense) => this.onExecuteSetDenseContentCommand(dense));
    private readonly _clickAssistantCommand = command<void>(() => this._assistantClicks.set(this._assistantClicks() + 1));
    private readonly _openDrawerCommand = command<void>(() => this._drawerReport.set(`Opened drawer ${this._drawerOpener.open()}.`));

    // #endregion

    // #region Properties

    /**
     * The selectable minimum sizes of the floating panel.
     */
    public get minimumSizes(): ReadonlyArray<IMinimumSize> {
        return MINIMUM_SIZES;
    }

    /**
     * Whether a dense content view blocks floating surfaces.
     */
    public get clearanceBlocked(): Signal<boolean> {
        return this._clearance.blocked;
    }

    /**
     * Whether the floating panel is shown.
     */
    public get hostVisible(): Signal<boolean> {
        return this._hostVisible.asReadonly();
    }

    /**
     * Whether the floating panel can be resized.
     */
    public get resizable(): Signal<boolean> {
        return this._resizable.asReadonly();
    }

    /**
     * The position and size of the floating panel.
     */
    public get position(): Signal<IFloatingHostPosition> {
        return this._position.asReadonly();
    }

    /**
     * The minimum size of the floating panel.
     */
    public get minimumSize(): Signal<IMinimumSize> {
        return this._minimumSize.asReadonly();
    }

    /**
     * Describes the current position of the panel.
     */
    public get positionText(): Signal<string> {
        return this._positionText;
    }

    /**
     * Describes the last position the panel reported.
     */
    public get positionReport(): Signal<string> {
        return this._positionReport;
    }

    /**
     * Whether the floating badge is shown.
     */
    public get surfaceVisible(): Signal<boolean> {
        return this._surfaceVisible.asReadonly();
    }

    /**
     * Whether the side panel is mounted.
     */
    public get panelVisible(): Signal<boolean> {
        return this._panelVisible.asReadonly();
    }

    /**
     * Whether the side panel is collapsed and releases its space.
     */
    public get panelCollapsed(): Signal<boolean> {
        return this._panelCollapsed.asReadonly();
    }

    /**
     * Whether the dock is mounted.
     */
    public get dockVisible(): Signal<boolean> {
        return this._dockVisible.asReadonly();
    }

    /**
     * Whether the dense content view is shown.
     */
    public get denseContent(): Signal<boolean> {
        return this._denseContent.asReadonly();
    }

    /**
     * The distance of the floating badge from the right viewport edge.
     */
    public get surfaceRight(): Signal<number> {
        return this._surfaceRight;
    }

    /**
     * The distance of the floating badge from the bottom viewport edge.
     */
    public get surfaceBottom(): Signal<number> {
        return this._surfaceBottom;
    }

    /**
     * Describes the reserved space.
     */
    public get clearanceReport(): Signal<string> {
        return this._clearanceReport;
    }

    /**
     * Describes the drawers the third section opened.
     */
    public get drawerReport(): Signal<string> {
        return this._drawerReport.asReadonly();
    }

    /**
     * Shows or hides the floating panel.
     */
    public get setHostVisibleCommand(): Command<boolean> {
        return this._setHostVisibleCommand;
    }

    /**
     * Hides the floating panel from its own close button.
     */
    public get closePanelCommand(): Command<void> {
        return this._closePanelCommand;
    }

    /**
     * Allows or prevents resizing the floating panel.
     */
    public get setResizableCommand(): Command<boolean> {
        return this._setResizableCommand;
    }

    /**
     * Chooses the minimum size of the floating panel.
     */
    public get selectMinimumSizeCommand(): Command<IMinimumSize> {
        return this._selectMinimumSizeCommand;
    }

    /**
     * Returns the floating panel to its initial position.
     */
    public get resetPositionCommand(): Command<void> {
        return this._resetPositionCommand;
    }

    /**
     * Applies a position the floating panel reported.
     */
    public get changePositionCommand(): Command<IFloatingHostPosition> {
        return this._changePositionCommand;
    }

    /**
     * Shows or hides the floating badge.
     */
    public get setSurfaceVisibleCommand(): Command<boolean> {
        return this._setSurfaceVisibleCommand;
    }

    /**
     * Mounts or removes the side panel.
     */
    public get setPanelVisibleCommand(): Command<boolean> {
        return this._setPanelVisibleCommand;
    }

    /**
     * Collapses or expands the side panel.
     */
    public get setPanelCollapsedCommand(): Command<boolean> {
        return this._setPanelCollapsedCommand;
    }

    /**
     * Mounts or removes the dock.
     */
    public get setDockVisibleCommand(): Command<boolean> {
        return this._setDockVisibleCommand;
    }

    /**
     * Blocks or releases floating surfaces for a dense content view.
     */
    public get setDenseContentCommand(): Command<boolean> {
        return this._setDenseContentCommand;
    }

    /**
     * Counts a click on the floating badge.
     */
    public get clickAssistantCommand(): Command<void> {
        return this._clickAssistantCommand;
    }

    /**
     * Opens the drawer with its exterior preview.
     */
    public get openDrawerCommand(): Command<void> {
        return this._openDrawerCommand;
    }

    // #endregion

    // #region Methods

    /**
     * Releases the content block before the presenter is disposed.
     */
    public override dispose(): void {
        this._releaseBlock?.();
        this._releaseBlock = null;
        super.dispose();
    }

    private onExecuteChangePositionCommand(position: IFloatingHostPosition): void {
        this._lastPosition.set(position);
        this._position.set(position);
    }

    private onExecuteSetDenseContentCommand(dense: boolean): void {
        this._denseContent.set(dense);
        this._releaseBlock?.();
        this._releaseBlock = dense ? this._clearance.blockForContent() : null;
    }

    // #endregion
}

/**
 * Formats a position for display.
 */
function describe(position: IFloatingHostPosition): string {
    return `x ${Math.round(position.x)}, y ${Math.round(position.y)}, ${Math.round(position.width)} × ${Math.round(position.height)}`;
}
