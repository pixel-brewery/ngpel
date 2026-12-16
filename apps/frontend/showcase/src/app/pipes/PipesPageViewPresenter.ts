// #region Imports

import { Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';

// #endregion

/**
 * The state of the pipes page: the editable sample text of the text pipes.
 */
@Injectable()
export class PipesPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _sample = signal('Katherine Johnson');
    private readonly _changeSampleCommand = command<string>((sample) => this._sample.set(sample));

    // #endregion

    // #region Properties

    /**
     * The editable sample text of the text pipes.
     */
    public get sample(): Signal<string> {
        return this._sample.asReadonly();
    }

    /**
     * Takes over the sample text the person typed.
     */
    public get changeSampleCommand(): Command<string> {
        return this._changeSampleCommand;
    }

    // #endregion
}
