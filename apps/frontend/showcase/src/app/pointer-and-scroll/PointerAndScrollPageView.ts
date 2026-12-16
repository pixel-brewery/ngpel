// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SheetService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { PointerIdleDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { AssignMenusComponent } from './AssignMenusComponent';
import { AssignSheet } from './AssignSheet';
import { DocumentScrollListsDirective } from './DocumentScrollListsDirective';
import { IdleTransitionsDirective } from './IdleTransitionsDirective';
import { PointerAndScrollPageViewPresenter } from './PointerAndScrollPageViewPresenter';

// #endregion

/**
 * `ngpPointerIdle` and `ngpOverlayScrollBoundary`, one section each:
 *
 * - a presentation stage that hides its toolbar while the pointer rests, with the timeout, the disabled state and a hold
 *   region to try, and a log of the reported transitions;
 * - two assignment menus whose lists scroll, one of them inside the directive, with the wheel events a document-level
 *   listener still receives and a modal sheet that locks the page behind it.
 */
@Component({
    selector: 'app-pointer-and-scroll-page',
    templateUrl: './PointerAndScrollPageView.html',
    styleUrl: './PointerAndScrollPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AssignMenusComponent,
        ButtonComponent,
        CardComponent,
        ChipComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        DocumentScrollListsDirective,
        IdleTransitionsDirective,
        PointerIdleDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [SheetService, AssignSheet, provideViewPresenter(PointerAndScrollPageViewPresenter)],
})
export class PointerAndScrollPageView extends View<PointerAndScrollPageViewPresenter> {}
