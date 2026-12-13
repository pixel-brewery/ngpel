---
title: 'Interface: IActivityLogController\<T\>'
generated: true
editUrl: false
---
# Interface: IActivityLogController\<T\>

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:5](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L5)

State and actions of an activity log whose data source is supplied by its host.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Properties

### entries

```ts
readonly entries: Signal<readonly T[]>;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:7](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L7)

Entries loaded for the active scope.

***

### hasMore

```ts
readonly hasMore: Signal<boolean>;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:13](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L13)

Whether another page can be requested.

***

### moreState

```ts
readonly moreState: Signal<ActivityLogState>;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:11](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L11)

Additional page request state, independent of visible entries.

***

### state

```ts
readonly state: Signal<ActivityLogState>;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:9](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L9)

Initial request state.

## Methods

### ensureLoaded()

```ts
ensureLoaded(): void;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:17](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L17)

Loads the first page on initial display.

#### Returns

`void`

***

### itemKey()

```ts
itemKey(item): string | number;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:15](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L15)

Resolves the stable entry key for rendering.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `item` | `T` |

#### Returns

`string` \| `number`

***

### loadMore()

```ts
loadMore(): void;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:23](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L23)

Requests the next page; ignored while the log is not loaded, a page is pending or no page remains.

#### Returns

`void`

***

### refresh()

```ts
refresh(): void;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L19)

Adds newly recorded entries while retaining previously loaded pages.

#### Returns

`void`

***

### reload()

```ts
reload(): void;
```

Defined in: [libs/ui/src/components/activity-log/IActivityLogController.ts:21](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/activity-log/IActivityLogController.ts#L21)

Loads the first page again and replaces the loaded entries.

#### Returns

`void`
