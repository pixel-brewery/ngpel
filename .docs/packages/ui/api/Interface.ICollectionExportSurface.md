---
title: 'Interface: ICollectionExportSurface'
generated: true
editUrl: false
---
# Interface: ICollectionExportSurface

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSurface.ts:12](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSurface.ts#L12)

Where the export opens, supplied by the application: a drawer, a dialog, a page or anything else.

## Methods

### open()

```ts
open(session): Promise<void>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSurface.ts:20](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSurface.ts#L20)

Shows the controls of a session and resolves once they are closed. A session that is still open by then counts as
cancelled, so closing the surface in any way is enough to cancel. It runs in an injection context, so a surface may
use `inject()`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `session` | [`ICollectionExportSession`](Interface.ICollectionExportSession)\<`string`\> | The session to show. |

#### Returns

`Promise`\<`void`\>
