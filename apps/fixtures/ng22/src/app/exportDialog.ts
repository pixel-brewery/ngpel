import { DOCUMENT, inject } from '@angular/core';
import type { ICollectionExportSurface } from '@pixel-brewery/ngpel-ui';

/** Opens an export in a plain browser dialog: the export logic does not depend on any component library. */
export const exportDialog: ICollectionExportSurface = {
    open: (session) => {
        const document = inject(DOCUMENT);
        const dialog = document.createElement('dialog');
        for (const column of session.columns) {
            const label = document.createElement('label');
            const box = document.createElement('input');
            box.type = 'checkbox';
            box.checked = session.selectedColumnKeys().includes(column.key);
            box.addEventListener('change', () => session.setColumnSelected(column.key, box.checked));
            label.append(box, column.header);
            dialog.append(label);
        }
        const confirm = document.createElement('button');
        confirm.textContent = 'Export';
        confirm.addEventListener('click', () => {
            if (session.confirm()) {
                dialog.close();
            }
        });
        dialog.append(confirm);
        document.body.append(dialog);
        dialog.showModal();

        return new Promise((resolve) =>
            dialog.addEventListener('close', () => {
                dialog.remove();
                resolve();
            }),
        );
    },
};
