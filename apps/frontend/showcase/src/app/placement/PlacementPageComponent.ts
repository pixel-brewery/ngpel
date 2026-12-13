// #region Imports

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { FloatingHostComponent, ViewportClearanceDirective, ViewportClearanceService, type IFloatingHostPosition } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PlacementDrawerSampleComponent } from './PlacementDrawerSampleComponent';

// #endregion

const INITIAL_POSITION: IFloatingHostPosition = { x: 120, y: 160, width: 360, height: 420 };
const SURFACE_GAP = 16;

/**
 * Surfaces that float above the page and keep their place, one section per building block:
 *
 * - `ngp-floating-host`, a panel that can be dragged by its header and resized from its corner;
 * - `ngpViewportClearance`, which reserves the space of a side panel or a dock so a floating surface keeps clear of it;
 * - `ngpDrawerExteriorPlacement`, which places drawer content outside the drawer beside its leading edge.
 */
@Component({
    selector: 'app-placement-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        FloatingHostComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        ViewportClearanceDirective,
    ],
    providers: [DrawerService, ViewportClearanceService],
    template: `
        <app-demo-page
            heading="Floating and placement"
            description="Building blocks that position surfaces above the page: a movable floating panel, the space reservations a floating surface keeps clear of, and content placed outside an open drawer. This page keeps its own reservation registry."
        >
            <app-demo-section
                heading="1. Floating host"
                description="Show the panel, drag it by its header and resize it from its lower right corner. The page owns the position and applies every positionChange; the minimum size limits resizing."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Show panel"
                    [isChecked]="hostVisible()"
                    (checked)="hostVisible.set(true)"
                    (unchecked)="hostVisible.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Resizable"
                    [isChecked]="resizable()"
                    (checked)="resizable.set(true)"
                    (unchecked)="resizable.set(false)"
                />
                <mosaik-segment appDemoControls aria-label="Minimum size">
                    @for (option of minimumSizes; track option.label) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.label"
                            [isChecked]="minimumSize() === option"
                            (checked)="minimumSize.set(option)"
                        />
                    }
                </mosaik-segment>
                <mosaik-button appDemoControls label="Reset position" appearance="outline" icon="undo" (click)="position.set(initialPosition)" />
                @if (hostVisible()) {
                    <ngp-floating-host
                        [position]="position()"
                        [minWidth]="minimumSize().width"
                        [minHeight]="minimumSize().height"
                        [resizable]="resizable()"
                        (positionChange)="onPositionChange($event)"
                    >
                        <div floatingHostHeader class="flex min-w-0 flex-1 items-center justify-between gap-2">
                            <mosaik-text text="Meeting notes" [truncate]="true" />
                            <mosaik-button appearance="plain" size="small" icon="close" aria-label="Close panel" (click)="hostVisible.set(false)" />
                        </div>
                        <div class="flex min-w-0 flex-col gap-3 p-4">
                            <mosaik-text text="Spring release sync" [wrap]="true" />
                            <mosaik-text text="Katherine Johnson confirmed the freeze date." [readonly]="true" [wrap]="true" />
                            <mosaik-text text="Alan Turing shares the export measurements on Thursday." [readonly]="true" [wrap]="true" />
                            <mosaik-text [text]="positionText()" [readonly]="true" [wrap]="true" />
                        </div>
                    </ngp-floating-host>
                }
                <mosaik-text [text]="positionReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Viewport clearance"
                description="The floating badge in the lower right corner keeps clear of every reservation. Open the side panel or the dock: each reserves the distance from its leading edge to its viewport edge. Collapsing the panel keeps it mounted but releases its space; dense content hides the floating badge altogether."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Floating badge"
                    [isChecked]="surfaceVisible()"
                    (checked)="surfaceVisible.set(true)"
                    (unchecked)="surfaceVisible.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Side panel"
                    [isChecked]="panelVisible()"
                    (checked)="panelVisible.set(true)"
                    (unchecked)="panelVisible.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Panel collapsed"
                    [isChecked]="panelCollapsed()"
                    (checked)="panelCollapsed.set(true)"
                    (unchecked)="panelCollapsed.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Dock"
                    [isChecked]="dockVisible()"
                    (checked)="dockVisible.set(true)"
                    (unchecked)="dockVisible.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Dense content"
                    [isChecked]="denseContent()"
                    (checked)="setDenseContent(true)"
                    (unchecked)="setDenseContent(false)"
                />
                <mosaik-text [text]="clearanceReport()" [readonly]="true" [wrap]="true" />
                @if (panelVisible()) {
                    <div class="fixed top-24 right-4 bottom-24 z-10 w-[280px]" ngpViewportClearance="right" [ngpViewportClearanceDisabled]="panelCollapsed()">
                        <mosaik-card
                            class="block h-full"
                            header="Side panel"
                            subHeader="Reserves the right edge"
                            [content]="
                                panelCollapsed()
                                    ? 'Collapsed: the space is released while the panel stays mounted.'
                                    : 'Open: the floating badge moves to its left.'
                            "
                        />
                    </div>
                }
                @if (dockVisible()) {
                    <div class="fixed inset-x-0 bottom-4 z-10 mx-auto w-[min(480px,90vw)]" ngpViewportClearance="bottom">
                        <mosaik-card header="Session dock" content="Reserves the bottom edge: the floating badge moves above it." />
                    </div>
                }
                @if (surfaceVisible() && !clearance.blocked()) {
                    <div class="fixed z-20" [style.right.px]="surfaceRight()" [style.bottom.px]="surfaceBottom()">
                        <mosaik-button variant="primary" icon="sparkle" label="Assistant" (click)="assistantClicks.set(assistantClicks() + 1)" />
                    </div>
                }
            </app-demo-section>

            <app-demo-section
                heading="3. Drawer exterior placement"
                description="Open the drawer: a preview card appears outside it, vertically centered beside the drawer's leading edge, and follows the drawer while it slides in. When the drawer and the preview do not fit side by side, the preview hides."
            >
                <mosaik-button appDemoControls label="Open drawer" icon="panel-right" (click)="openDrawer()" />
                <mosaik-text [text]="drawerReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class PlacementPageComponent {
    // #region Fields

    private readonly _drawers = inject(DrawerService);
    private readonly _destroyRef = inject(DestroyRef);
    private readonly _lastPosition = signal<IFloatingHostPosition | null>(null);
    private _releaseBlock: (() => void) | null = null;

    // #endregion

    // #region Ctor

    /**
     * Releases the content block when the page leaves.
     */
    public constructor() {
        this._destroyRef.onDestroy(() => this._releaseBlock?.());
    }

    // #endregion

    // #region Properties

    /**
     * The reservations of this page.
     */
    protected readonly clearance = inject(ViewportClearanceService);

    /**
     * The position the panel starts from and returns to.
     */
    protected readonly initialPosition = INITIAL_POSITION;

    /**
     * Whether the floating panel is shown.
     */
    protected readonly hostVisible = signal(false);

    /**
     * Whether the floating panel can be resized.
     */
    protected readonly resizable = signal(true);

    /**
     * The position and size of the floating panel.
     */
    protected readonly position = signal<IFloatingHostPosition>(INITIAL_POSITION);

    /**
     * The selectable minimum sizes of the floating panel.
     */
    protected readonly minimumSizes: ReadonlyArray<{ readonly label: string; readonly width: number; readonly height: number }> = [
        { label: 'Minimum 240 × 200', width: 240, height: 200 },
        { label: 'Minimum 320 × 400', width: 320, height: 400 },
    ];

    /**
     * The minimum size of the floating panel.
     */
    protected readonly minimumSize = signal(this.minimumSizes[1] ?? { label: '', width: 320, height: 400 });

    /**
     * Describes the current position of the panel.
     */
    protected readonly positionText = computed(() => describe(this.position()));

    /**
     * Describes the last position the panel reported.
     */
    protected readonly positionReport = computed(() => {
        const position = this._lastPosition();
        return position === null ? 'positionChange has not reported yet.' : `positionChange reported ${describe(position)}.`;
    });

    /**
     * Whether the floating badge is shown.
     */
    protected readonly surfaceVisible = signal(true);

    /**
     * Whether the side panel is mounted.
     */
    protected readonly panelVisible = signal(false);

    /**
     * Whether the side panel is collapsed and releases its space.
     */
    protected readonly panelCollapsed = signal(false);

    /**
     * Whether the dock is mounted.
     */
    protected readonly dockVisible = signal(false);

    /**
     * Whether a dense content view blocks floating surfaces.
     */
    protected readonly denseContent = signal(false);

    /**
     * How often the floating badge was clicked.
     */
    protected readonly assistantClicks = signal(0);

    /**
     * The distance of the floating badge from the right viewport edge.
     */
    protected readonly surfaceRight = computed(() => this.clearance.right() + SURFACE_GAP);

    /**
     * The distance of the floating badge from the bottom viewport edge.
     */
    protected readonly surfaceBottom = computed(() => this.clearance.bottom() + SURFACE_GAP);

    /**
     * Describes the reserved space.
     */
    protected readonly clearanceReport = computed(
        () =>
            `Reserved: right ${this.clearance.right()} px, bottom ${this.clearance.bottom()} px; blocked is ${this.clearance.blocked()}. ` +
            `The badge was clicked ${this.assistantClicks()} times.`,
    );

    /**
     * Describes the drawers the third section opened.
     */
    protected readonly drawerReport = signal('No drawer has been opened yet.');

    // #endregion

    // #region Methods

    /**
     * Applies a position the floating panel reported.
     *
     * @param position The new position and size.
     */
    protected onPositionChange(position: IFloatingHostPosition): void {
        this._lastPosition.set(position);
        this.position.set(position);
    }

    /**
     * Blocks or releases floating surfaces for a dense content view.
     *
     * @param dense Whether the dense content is shown.
     */
    protected setDenseContent(dense: boolean): void {
        this.denseContent.set(dense);
        this._releaseBlock?.();
        this._releaseBlock = dense ? this.clearance.blockForContent() : null;
    }

    /**
     * Opens the drawer with its exterior preview.
     */
    protected openDrawer(): void {
        const ref = this._drawers.show(PlacementDrawerSampleComponent, {
            size: { width: '26rem' },
            maxSize: { width: '96vw' },
        });
        this.drawerReport.set(`Opened drawer ${ref.id}.`);
    }

    // #endregion
}

/**
 * Formats a position for display.
 */
function describe(position: IFloatingHostPosition): string {
    return `x ${Math.round(position.x)}, y ${Math.round(position.y)}, ${Math.round(position.width)} × ${Math.round(position.height)}`;
}
