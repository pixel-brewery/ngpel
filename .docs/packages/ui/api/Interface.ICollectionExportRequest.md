---
title: 'Interface: ICollectionExportRequest\<TFormat\>'
generated: true
editUrl: false
---
# Interface: ICollectionExportRequest\<TFormat\>

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:14](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L14)

Describes what can be exported. A collection view supplies the columns.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tformat"></a> `TFormat` *extends* `string` | [`CollectionExportFormat`](TypeAlias.CollectionExportFormat) | Formats the export offers. |

## Properties

### availableFormats?

```ts
readonly availableFormats?: readonly TFormat[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:29](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L29)

Formats the user can choose from.

#### Default

```ts
['xlsx', 'csv', 'ods']
```

***

### columns

```ts
readonly columns: readonly ICollectionExportColumn[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:16](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L16)

All exportable columns with their metadata.

***

### defaultFormat?

```ts
readonly defaultFormat?: TFormat;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:32](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L32)

Format selected at the start. The first available one without it.

***

### recordCount?

```ts
readonly recordCount?: number;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:22](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L22)

Number of records that match the current filter, when known.

***

### selectedColumnKeys?

```ts
readonly selectedColumnKeys?: readonly string[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportRequest.ts#L19)

Keys of the columns selected at the start. All columns are selected without them.
