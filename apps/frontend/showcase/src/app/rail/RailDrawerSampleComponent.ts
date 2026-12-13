// #region Imports

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { DrawerHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/drawer';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import {
    DRAWER_REF,
    DrawerContentDirective,
    DrawerFooterDirective,
    DrawerHeaderDirective,
    DrawerRailDirective,
} from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { RailActionComponent, RailActionsComponent, RailComponent, RailContentDirective } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The drawer the rail page opens: a ticket with a rail of related panels in the drawer's rail column. The rail uses its
 * adaptive drawer layout, so an opened panel widens the drawer and, below the medium breakpoint, the actions float.
 */
@Component({
    selector: 'app-rail-drawer-sample',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        DrawerContentDirective,
        DrawerFooterDirective,
        DrawerHeaderComponent,
        DrawerHeaderDirective,
        DrawerRailDirective,
        RailActionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        TextComponent,
    ],
    template: `
        <ng-template mosaikDrawerHeader>
            <mosaik-drawer-header text="Ticket 1042" subText="Spring release" />
        </ng-template>
        <ng-template mosaikDrawerContent>
            <div class="flex min-w-0 flex-col gap-3 p-2">
                <mosaik-text text="The export of the quarterly report times out for large workspaces." [wrap]="true" />
                <mosaik-text text="Reported by Grace Hopper, assigned to Alan Turing." [readonly]="true" [wrap]="true" />
                <mosaik-text [text]="hint" [readonly]="true" [wrap]="true" />
            </div>
        </ng-template>
        <ng-template mosaikDrawerRail>
            <ngp-rail layout="adaptive-drawer" backLabel="Back to actions" closeLabel="Close panel">
                <ngp-rail-actions>
                    <ngp-rail-action target="details" label="Details" floatingLabel="Details" icon="info" />
                    <ngp-rail-action target="comments" label="Comments" floatingLabel="Comments" icon="chat" />
                    <ngp-rail-action target="files" label="Files" floatingLabel="Files" icon="attach" />
                </ngp-rail-actions>
                <div ngpRailContent="details" class="flex min-w-0 flex-col gap-2 p-2">
                    <mosaik-text text="Priority: high" [wrap]="true" />
                    <mosaik-text text="Component: reporting" [wrap]="true" />
                    <mosaik-text text="Due: in two weeks" [wrap]="true" />
                </div>
                <div ngpRailContent="comments" class="flex min-w-0 flex-col gap-2 p-2">
                    <mosaik-text text="Alan Turing: I can reproduce it with 40,000 rows." [wrap]="true" />
                    <mosaik-text text="Grace Hopper: Splitting the export into pages should help." [wrap]="true" />
                </div>
                <div ngpRailContent="files" class="flex min-w-0 flex-col gap-2 p-2">
                    <mosaik-text text="export-log.txt" [wrap]="true" />
                    <mosaik-text text="timeout-trace.json" [wrap]="true" />
                </div>
            </ngp-rail>
        </ng-template>
        <ng-template mosaikDrawerFooter>
            <mosaik-button label="Close" appearance="outline" (click)="close()" />
        </ng-template>
    `,
})
export class RailDrawerSampleComponent {
    // #region Fields

    private readonly _drawerRef = inject(DRAWER_REF);

    // #endregion

    // #region Properties

    /**
     * Explains what the rail does inside the drawer.
     */
    protected readonly hint = 'Open a panel from the rail: the drawer widens for it and narrows again when you go back.';

    // #endregion

    // #region Methods

    /**
     * Closes the drawer.
     */
    protected close(): void {
        this._drawerRef.close();
    }

    // #endregion
}
