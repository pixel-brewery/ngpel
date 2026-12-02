// #region Imports

import type { ICollectionExportSession } from './ICollectionExportSession';

// #endregion

/**
 * Where the export opens, supplied by the application: a drawer, a dialog, a page or anything else.
 *
 * @public
 */
export interface ICollectionExportSurface {
    /**
     * Shows the controls of a session and resolves once they are closed. A session that is still open by then counts as
     * cancelled, so closing the surface in any way is enough to cancel. It runs in an injection context, so a surface may
     * use `inject()`.
     *
     * @param session - The session to show.
     */
    open(session: ICollectionExportSession<string>): Promise<void>;
}
