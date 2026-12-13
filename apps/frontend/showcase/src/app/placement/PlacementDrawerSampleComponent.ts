// #region Imports

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DrawerHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/drawer';
import { PortalComponent } from '@pixel-brewery/mosaik-elements-angular/components/portal';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { DRAWER_REF, DrawerContentDirective, DrawerFooterDirective, DrawerHeaderDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { DrawerExteriorPlacementDirective } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The drawer the placement page opens: a document in the drawer and its preview outside the drawer, on the backdrop
 * beside the drawer's leading edge.
 */
@Component({
    selector: 'app-placement-drawer-sample',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DrawerContentDirective,
        DrawerExteriorPlacementDirective,
        DrawerFooterDirective,
        DrawerHeaderComponent,
        DrawerHeaderDirective,
        PortalComponent,
        TextComponent,
    ],
    template: `
        <ng-template mosaikDrawerHeader>
            <mosaik-drawer-header text="Release notes" subText="Spring release" />
        </ng-template>
        <ng-template mosaikDrawerContent>
            <div class="flex min-w-0 flex-col gap-3 p-2">
                <mosaik-text text="The preview of the attached screenshot sits outside the drawer, centered beside its leading edge." [wrap]="true" />
                <mosaik-text
                    text="Narrow the window until the drawer and the preview no longer fit side by side: the preview hides. Widen it again and it comes back."
                    [readonly]="true"
                    [wrap]="true"
                />
            </div>
            <mosaik-portal>
                <div ngpDrawerExteriorPlacement class="w-[280px]">
                    <mosaik-card
                        header="Screenshot preview"
                        subHeader="settings-redesign.png"
                        content="The redesigned settings page with the new navigation on the left."
                    />
                </div>
            </mosaik-portal>
        </ng-template>
        <ng-template mosaikDrawerFooter>
            <mosaik-button label="Close" appearance="outline" (click)="close()" />
        </ng-template>
    `,
})
export class PlacementDrawerSampleComponent {
    // #region Fields

    private readonly _drawerRef = inject(DRAWER_REF);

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
