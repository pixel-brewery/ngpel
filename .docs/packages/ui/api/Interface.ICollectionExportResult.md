---
title: 'Interface: ICollectionExportResult\<TFormat\>'
generated: true
editUrl: false
---
# Interface: ICollectionExportResult\<TFormat\>

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportResult.ts:14](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportResult.ts#L14)

The confirmed choice of a collection export.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tformat"></a> `TFormat` *extends* `string` | [`CollectionExportFormat`](TypeAlias.CollectionExportFormat) | Formats the export offers. |

## Properties

### columns

```ts
readonly columns: readonly ICollectionExportColumn[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportResult.ts:16](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportResult.ts#L16)

Selected columns in the order of the request.

***

### format

```ts
readonly format: TFormat;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportResult.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportResult.ts#L19)

Chosen format.
