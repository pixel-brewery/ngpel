---
title: 'Class: RailComponent'
generated: true
editUrl: false
---
# Class: RailComponent

Defined in: [libs/ui/src/components/rail/RailComponent.ts:199](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L199)

Coordinates a compact action list with one independently declared drawer rail at a time.

## Implements

- `AfterContentInit`
- [`IRailHost`](Interface.IRailHost)

## Constructors

### Constructor

```ts
new RailComponent(): RailComponent;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:233](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L233)

Constructs a rail coordinator and restores its drawer when the local rail is destroyed.

#### Returns

`RailComponent`

## Properties

### activeContentKey

```ts
readonly activeContentKey: Signal<string | null>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:332](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L332)

Key of the independently declared content currently visible in the rail.

#### Implementation of

[`IRailHost`](Interface.IRailHost).[`activeContentKey`](Interface.IRailHost#activecontentkey)

***

### backLabel

```ts
readonly backLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:296](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L296)

Accessible label and tooltip of the generic return action.

***

### backTestId

```ts
readonly backTestId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:304](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L304)

Stable automation contract for the generic return action.

***

### canGoBack

```ts
protected readonly canGoBack: Signal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:349](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L349)

Whether a content view is open that the back action can close.

***

### closeLabel

```ts
readonly closeLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:321](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L321)

Accessible label of the sheet's close action.

***

### closeTestId

```ts
readonly closeTestId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:324](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L324)

Optional automation identifier for the sheet's close action.

***

### contents

```ts
protected readonly contents: QueryList<RailContentDirective>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:341](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L341)

Rail contents registered below this local coordinator.

***

### floating

```ts
readonly floating: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:307](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L307)

Presents activated content in a sheet, leaving the host drawer width intact.

***

### isAdaptiveDrawer

```ts
protected readonly isAdaptiveDrawer: Signal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:312](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L312)

***

### isFloating

```ts
readonly isFloating: Signal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:315](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L315)

Current presentation mode, available to participating rail actions.

#### Implementation of

[`IRailHost`](Interface.IRailHost).[`isFloating`](Interface.IRailHost#isfloating)

***

### layout

```ts
readonly layout: InputSignal<"standard" | "adaptive-drawer">;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:310](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L310)

Uses an adaptive drawer rail with floating actions below the Mosaik medium breakpoint.

***

### usesFloatingActions

```ts
readonly usesFloatingActions: Signal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:318](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L318)

Whether the rail gives its column back to the drawer and shows floating action buttons.

#### Implementation of

[`IRailHost`](Interface.IRailHost).[`usesFloatingActions`](Interface.IRailHost#usesfloatingactions)

## Methods

### activateContent()

```ts
activateContent(target): void;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:394](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L394)

Activates registered content and expands the surrounding drawer rail.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `string` | Stable key selected by a rail action. |

#### Returns

`void`

#### Implementation of

[`IRailHost`](Interface.IRailHost).[`activateContent`](Interface.IRailHost#activatecontent)

***

### hasContent()

```ts
hasContent(target): boolean;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:412](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L412)

Indicates whether content is currently registered for a key.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `target` | `string` | Stable content key to inspect. |

#### Returns

`boolean`

Whether matching content exists.

#### Implementation of

[`IRailHost`](Interface.IRailHost).[`hasContent`](Interface.IRailHost#hascontent)

***

### ngAfterContentInit()

```ts
ngAfterContentInit(): void;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:377](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L377)

Keeps the coordinator consistent when conditionally declared rail content disappears.

#### Returns

`void`

#### Implementation of

`AfterContentInit.ngAfterContentInit`

***

### onBack()

```ts
protected onBack(event): void;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:361](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L361)

Closes the open content view from the back or close button.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the back or close button. |

#### Returns

`void`

***

### onSheetCloseAttempted()

```ts
protected onSheetCloseAttempted(): void;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:421](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L421)

#### Returns

`void`

***

### onSheetClosed()

```ts
protected onSheetClosed(): void;
```

Defined in: [libs/ui/src/components/rail/RailComponent.ts:417](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailComponent.ts#L417)

#### Returns

`void`
