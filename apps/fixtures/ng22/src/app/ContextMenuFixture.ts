import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent, ContextMenuComponent, DataTableComponent, MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular';
import { ContextMenuContentDirective, ContextMenuTriggerDirective, ContextMenuValueDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/context-menu';

@Component({
    selector: 'app-context-menu-fixture',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        ContextMenuComponent,
        ContextMenuContentDirective,
        ContextMenuTriggerDirective,
        ContextMenuValueDirective,
        DataTableComponent,
        MenuComponent,
        MenuItemComponent,
    ],
    template: `
        <h2>Context menu</h2>
        @for (item of items; track item.name) {
            <mosaik-button [label]="item.name" [mosaikContextMenuFor]="menu" [mosaikContextMenuValue]="item" [mosaikContextMenuOpenOnClick]="true" />
        }
        <mosaik-data-table [source]="items" [autoGenerateColumns]="true" [resizable]="true" [mosaikContextMenuFor]="menu" />
        <mosaik-context-menu #menu>
            <mosaik-menu>
                <ng-template [mosaikContextMenuContent]="items" let-item>
                    <mosaik-menu-item label="Unavailable" [disabled]="true" />
                    <mosaik-menu-item [label]="'Select ' + item.name" (activated)="selected.set(item.name)" />
                </ng-template>
            </mosaik-menu>
        </mosaik-context-menu>
        <p data-ngp-context-selection>{{ selected() }}</p>
    `,
})
export class ContextMenuFixture {
    protected readonly items = [
        { name: 'First record', status: 'Ready' },
        { name: 'Second record', status: 'Waiting' },
    ];
    protected readonly selected = signal('');
}
