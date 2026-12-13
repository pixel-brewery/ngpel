// #region Imports

import { ChangeDetectionStrategy, Component, input, output, type InputSignal, type OutputEmitterRef } from '@angular/core';
import { ButtonComponent, IconNameDirective } from '@pixel-brewery/mosaik-elements-angular';

// #endregion

/**
 * Sticky primary action rendered above an entity picker list.
 *
 * @public
 */
@Component({
    selector: 'ngp-picker-create-action',
    template: `
        <div part="root" class="flex border-b border-(--mosaik-scheme-highlight) bg-(--mosaik-scheme-surface) p-4">
            <mosaik-button
                class="w-full"
                [label]="label()"
                [iconName]="'add'"
                [appearance]="'solid'"
                [variant]="'primary'"
                [disabled]="disabled()"
                (click)="onCreate($event)"
            />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'sticky top-0 z-10 block shrink-0',
    },
    imports: [ButtonComponent, IconNameDirective],
})
export class PickerCreateActionComponent {
    // #region Fields

    /**
     * Label describing the entity create action.
     *
     * @public
     * @readonly
     */
    public readonly label: InputSignal<string> = input.required<string>();

    /**
     * Whether the create action is currently unavailable.
     *
     * @public
     * @readonly
     */
    public readonly disabled: InputSignal<boolean> = input(false);

    /**
     * Emits when the user requests the entity create workflow.
     *
     * @public
     * @readonly
     */
    public readonly create: OutputEmitterRef<void> = output<void>();

    // #endregion

    // #region Ctor

    // #endregion

    // #region Properties

    // #endregion

    // #region Methods

    /**
     * Requests the create workflow without letting the click reach the picker that hosts the action.
     *
     * @protected
     * @param event - The click on the create button.
     */
    protected onCreate(event: Event): void {
        event.preventDefault();
        event.stopPropagation();

        if (this.disabled()) {
            return;
        }

        this.create.emit();
    }

    // #endregion
}
