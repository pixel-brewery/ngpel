// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SheetContentDirective, SheetHeaderDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { SheetHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/sheet';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { AssignMenusComponent } from './AssignMenusComponent';
import { AssignSheetViewPresenter } from './AssignSheetViewPresenter';

// #endregion

/**
 * The modal sheet that locks the page behind it while the assignment menus scroll inside it.
 */
@Component({
    selector: 'app-assign-sheet',
    templateUrl: './AssignSheetView.html',
    styleUrl: './AssignSheetView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [AssignMenusComponent, SheetContentDirective, SheetHeaderComponent, SheetHeaderDirective, TextComponent],
    providers: [provideViewPresenter(AssignSheetViewPresenter)],
})
export class AssignSheetView extends View<AssignSheetViewPresenter> {}
