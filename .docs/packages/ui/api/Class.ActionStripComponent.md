---
title: 'Class: ActionStripComponent\<T\>'
generated: true
editUrl: false
---
# Class: ActionStripComponent\<T\>

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:89](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L89)

Hosts one item-anchored action strip whose actions are declared as projected HTML.

One component instance is reused for every trigger. Its Mosaik popup is attached to the active
item and its template context is replaced whenever the hovered or focused item changes.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` | Context value resolved by a trigger. |

## Implements

- `OnDestroy`

## Constructors

### Constructor

```ts
new ActionStripComponent<T>(): ActionStripComponent<T>;
```

#### Returns

`ActionStripComponent`\<`T`\>

## Properties

### activeRequest

```ts
protected readonly activeRequest: Signal<
  | IActionStripShowRequest<T>
| null>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:128](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L128)

Active item exposed to the declarative content template.

***

### content

```ts
protected readonly content: Signal<
  | ActionStripContentDirective<T>
| undefined>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:131](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L131)

Caller-provided declarative action template.

***

### enter

```ts
readonly enter: InputSignal<IAnimationReferenceMetadata | null>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:117](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L117)

Motion of the opening surface. Without a value the theme decides.

***

### exit

```ts
readonly exit: InputSignal<IAnimationReferenceMetadata | null>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:125](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L125)

Motion of the closing surface. Without a value the theme decides.

## Methods

### cancelScheduledHide()

```ts
cancelScheduledHide(): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:183](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L183)

Cancels a pending hide while pointer or focus is inside the floating action surface.

#### Returns

`void`

***

### hide()

```ts
hide(origin?): Promise<void>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:198](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L198)

Hides the strip and clears its active item context.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `origin?` | `HTMLElement` | Optional item expected to own the currently visible strip. |

#### Returns

`Promise`\<`void`\>

***

### ngOnDestroy()

```ts
ngOnDestroy(): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:138](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L138)

Cancels deferred interaction work before Angular destroys the strip.

#### Returns

`void`

#### Implementation of

`OnDestroy.ngOnDestroy`

***

### onActionInteraction()

```ts
protected onActionInteraction(event): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:227](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L227)

Stops item activation and hides the strip after an action has handled its event.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `event` | `Event` |

#### Returns

`void`

***

### onClosed()

```ts
protected onClosed(): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:245](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L245)

Clears transient item context after Mosaik closes the popup.

#### Returns

`void`

***

### onInteraction()

```ts
protected onInteraction(event): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:222](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L222)

Stops pointer and keyboard events from activating the item beneath the strip.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `event` | `Event` |

#### Returns

`void`

***

### onSurfaceEnter()

```ts
protected onSurfaceEnter(): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:209](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L209)

Keeps the strip open while its surface contains pointer or keyboard focus.

#### Returns

`void`

***

### onSurfaceLeave()

```ts
protected onSurfaceLeave(event): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:214](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L214)

Starts the hide bridge after pointer or keyboard focus leaves the action surface.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `event` | `PointerEvent` \| `FocusEvent` |

#### Returns

`void`

***

### scheduleHide()

```ts
scheduleHide(origin?): void;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:168](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L168)

Schedules hiding after a short pointer bridge between an item and its floating strip.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `origin?` | `HTMLElement` | Optional item expected to own the currently visible strip. |

#### Returns

`void`

***

### show()

```ts
show(request): Promise<void>;
```

Defined in: [libs/ui/src/components/action-strip/ActionStripComponent.ts:150](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/action-strip/ActionStripComponent.ts#L150)

Shows this strip at the top end of an item and exposes that item's value to the template.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`IActionStripShowRequest`](Interface.IActionStripShowRequest)\<`T`\> | Active item context and its host element. |

#### Returns

`Promise`\<`void`\>
