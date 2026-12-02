---
title: 'Class: CollectionExportService'
generated: true
editUrl: false
---
# Class: CollectionExportService

Defined in: [libs/ui/src/collection-view/exporting/CollectionExportService.ts:20](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/CollectionExportService.ts#L20)

Lets the user configure an export in the user interface of the application. Features call [open](#open) and do
not know where the export opens; the application decides that with `provideCollectionExport()`.

## Constructors

### Constructor

```ts
new CollectionExportService(): CollectionExportService;
```

#### Returns

`CollectionExportService`

## Methods

### open()

```ts
open<TFormat>(request): Promise<
  | ICollectionExportResult<TFormat>
| undefined>;
```

Defined in: [libs/ui/src/collection-view/exporting/CollectionExportService.ts:38](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/CollectionExportService.ts#L38)

Opens an export and returns the choice of the user.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tformat"></a> `TFormat` *extends* `string` | [`CollectionExportFormat`](TypeAlias.CollectionExportFormat) | Formats the export offers. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`ICollectionExportRequest`](Interface.ICollectionExportRequest)\<`TFormat`\> | What can be exported. |

#### Returns

`Promise`\<
  \| [`ICollectionExportResult`](Interface.ICollectionExportResult)\<`TFormat`\>
  \| `undefined`\>

The selected columns and format, or `undefined` when the user cancels.

#### Throws

When the application has no surface for exports.
