---
title: 'Interface: ICollectionExportSession\<TFormat\>'
generated: true
editUrl: false
---
# Interface: ICollectionExportSession\<TFormat\>

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L19)

The state of one export between its request and its outcome, without any user interface.

A surface binds its controls to the signals and reports the choices of the user through the methods. The session
ends once, with [confirm](#confirm) or [cancel](#cancel); calls after that have no effect.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-tformat"></a> `TFormat` *extends* `string` | [`CollectionExportFormat`](TypeAlias.CollectionExportFormat) | Formats the export offers. |

## Properties

### canConfirm

```ts
readonly canConfirm: Signal<boolean>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:42](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L42)

Whether the current choice can be exported: it has at least one column and the session has not ended.

***

### canDeselectAll

```ts
readonly canDeselectAll: Signal<boolean>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:39](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L39)

Whether at least one column is selected.

***

### canSelectAll

```ts
readonly canSelectAll: Signal<boolean>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:36](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L36)

Whether at least one column is not selected yet.

***

### columns

```ts
readonly columns: readonly ICollectionExportColumn[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:21](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L21)

All exportable columns in the order of the request.

***

### formats

```ts
readonly formats: readonly TFormat[];
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:24](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L24)

Formats the user can choose from.

***

### isSettled

```ts
readonly isSettled: Signal<boolean>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:45](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L45)

Whether the session has ended.

***

### outcome

```ts
readonly outcome: Promise<
  | ICollectionExportResult<TFormat>
| undefined>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:48](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L48)

Resolves with the confirmed choice, or with `undefined` when the export is cancelled.

***

### recordCount

```ts
readonly recordCount: number | null;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:27](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L27)

Number of records that will be exported, or `null` when it is not known.

***

### selectedColumnKeys

```ts
readonly selectedColumnKeys: Signal<readonly string[]>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:30](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L30)

Keys of the selected columns in the order of the request.

***

### selectedFormat

```ts
readonly selectedFormat: Signal<TFormat>;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:33](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L33)

Selected format.

## Methods

### cancel()

```ts
cancel(): void;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:70](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L70)

Ends the session without a choice.

#### Returns

`void`

***

### confirm()

```ts
confirm(): boolean;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:67](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L67)

Ends the session with the current choice.

#### Returns

`boolean`

Whether the choice was confirmed. `false` keeps the session open, so the surface can explain why.

***

### deselectAll()

```ts
deselectAll(): void;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:57](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L57)

Deselects every column.

#### Returns

`void`

***

### selectAll()

```ts
selectAll(): void;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:54](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L54)

Selects every column.

#### Returns

`void`

***

### selectFormat()

```ts
selectFormat(format): void;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:60](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L60)

Chooses a format. A format that is not offered is ignored.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `format` | `TFormat` |

#### Returns

`void`

***

### setColumnSelected()

```ts
setColumnSelected(key, selected): void;
```

Defined in: [libs/ui/src/collection-view/exporting/ICollectionExportSession.ts:51](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/collection-view/exporting/ICollectionExportSession.ts#L51)

Selects or deselects a column. Unknown keys are ignored.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |
| `selected` | `boolean` |

#### Returns

`void`
