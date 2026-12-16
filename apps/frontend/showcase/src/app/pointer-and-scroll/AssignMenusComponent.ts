// #region Imports

import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DropDownButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/drop-down-button';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { OverlayScrollBoundaryDirective } from '@pixel-brewery/ngpel-ui';

// #endregion

/**
 * The two assignment menus of the pointer and scroll page: one with a plain scrolling list, one whose list scrolls
 * inside `ngpOverlayScrollBoundary`.
 */
@Component({
    selector: 'app-assign-menus',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [DropDownButtonComponent, MenuComponent, MenuItemComponent, OverlayScrollBoundaryDirective],
    styles: ':host { display: contents; }',
    template: `
        <div class="flex min-w-0 flex-wrap items-center gap-3">
            <mosaik-dropdown-button label="Assign (plain list)" icon="person" appearance="soft" dropDownMaxHeight="320px">
                <div class="max-h-48 overflow-y-auto" data-scroll-list="plain">
                    <mosaik-menu>
                        @for (person of people(); track person) {
                            <mosaik-menu-item [label]="person" (activated)="assigned.emit(person)" />
                        }
                    </mosaik-menu>
                </div>
            </mosaik-dropdown-button>
            <mosaik-dropdown-button label="Assign (bounded list)" icon="person" appearance="soft" dropDownMaxHeight="320px">
                <div class="max-h-48 overflow-y-auto" data-scroll-list="bounded" ngpOverlayScrollBoundary>
                    <mosaik-menu>
                        @for (person of people(); track person) {
                            <mosaik-menu-item [label]="person" (activated)="assigned.emit(person)" />
                        }
                    </mosaik-menu>
                </div>
            </mosaik-dropdown-button>
        </div>
    `,
})
export class AssignMenusComponent {
    // #region Properties

    /**
     * The people the menus offer.
     */
    public readonly people = input.required<ReadonlyArray<string>>();

    /**
     * Emits the person chosen in either menu.
     */
    public readonly assigned = output<string>();

    // #endregion
}
