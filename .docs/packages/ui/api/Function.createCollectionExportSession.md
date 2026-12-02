---
title: 'Function: createCollectionExportSession()'
generated: true
editUrl: false
---
# Function: createCollectionExportSession()

```ts
function createCollectionExportSession<TFormat>(request): ICollectionExportSession<TFormat>;
```

Defined in: [libs/ui/src/collection-view/exporting/createCollectionExportSession.ts:136](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/createCollectionExportSession.ts#L136)

Creates the state of one export. Use it directly when a view already has a place for the export controls; otherwise
open the export through `CollectionExportService`, which hands the session to the surface of the application.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tformat"></a> `TFormat` *extends* `string` | [`CollectionExportFormat`](TypeAlias.CollectionExportFormat) | Formats the export offers. |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`ICollectionExportRequest`](Interface.ICollectionExportRequest)\<`TFormat`\> | What can be exported. |

## Returns

[`ICollectionExportSession`](Interface.ICollectionExportSession)\<`TFormat`\>

The session.
