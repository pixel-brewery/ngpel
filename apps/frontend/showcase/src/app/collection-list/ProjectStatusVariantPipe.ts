// #region Imports

import { Pipe, type PipeTransform } from '@angular/core';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import type { IProjectItem } from './IProjectItem';

// #endregion

const STATUS_VARIANTS: Readonly<Record<IProjectItem['status'], Variant>> = { Active: 'success', Paused: 'warning', Archived: 'neutral' };

/**
 * Maps the status of a project to the variant of its status chip.
 */
@Pipe({ name: 'appProjectStatusVariant' })
export class ProjectStatusVariantPipe implements PipeTransform {
    // #region Methods

    /**
     * Returns the chip variant of a project status.
     *
     * @param status - The status of the project.
     * @returns The variant the status chip uses.
     */
    public transform(status: IProjectItem['status']): Variant {
        return STATUS_VARIANTS[status];
    }

    // #endregion
}
