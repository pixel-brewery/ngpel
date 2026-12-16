// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormRoot } from '@angular/forms/signals';
import { FormFieldStateDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/error';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { FormFieldComponent } from '@pixel-brewery/mosaik-elements-angular/components/forms';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { FocusTargetDirective, ScrollToErrorDirective, ScrollToErrorTriggerDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { FormErrorsPageViewPresenter } from './FormErrorsPageViewPresenter';

// #endregion

/**
 * The form error navigation directives, one section per use case:
 *
 * - `ngpScrollToError` on a Signal Forms form inside a scroll region, revealed by the form's own submit and by an
 *   `ngpScrollToErrorTrigger` outside the form;
 * - `ngpFocusTarget` moving focus to a field by key, with a fallback marker and every scroll alignment.
 */
@Component({
    selector: 'app-form-errors-page',
    templateUrl: './FormErrorsPageView.html',
    styleUrl: './FormErrorsPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        FocusTargetDirective,
        FormFieldComponent,
        FormFieldDirective,
        FormFieldStateDirective,
        FormRoot,
        ScrollToErrorDirective,
        ScrollToErrorTriggerDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(FormErrorsPageViewPresenter)],
})
export class FormErrorsPageView extends View<FormErrorsPageViewPresenter> {}
