---
title: 'Class: RailActionComponent'
generated: true
editUrl: false
---
# Class: RailActionComponent

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:71](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L71)

Renders one compact action that either activates independently declared rail content
or hosts another action directive when no target is supplied.

## Constructors

### Constructor

```ts
new RailActionComponent(): RailActionComponent;
```

#### Returns

`RailActionComponent`

## Properties

### \_railHost

```ts
protected readonly _railHost: IRailHost;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:74](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L74)

***

### appearance

```ts
readonly appearance: InputSignal<Appearance>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:126](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L126)

Visual Mosaik appearance of the action.

***

### canActivate

```ts
protected readonly canActivate: Signal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:174](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L174)

Whether the action is visible, settled, enabled and its target content exists.

***

### disabled

```ts
readonly disabled: InputSignal<boolean | Signal<boolean>>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:142](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L142)

Indicates whether the action is currently unavailable.

***

### floatingAction

```ts
protected readonly floatingAction: Signal<boolean> | (() => false);
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:75](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L75)

***

### floatingLabel

```ts
readonly floatingLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:102](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L102)

Short visual label used when the action floats.

***

### icon

```ts
readonly icon: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:110](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L110)

Mosaik icon rendered by the compact action.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:99](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L99)

Accessible label and tooltip for the compact action.

***

### loading

```ts
readonly loading: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:150](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L150)

Replaces the action with a size-preserving skeleton while its feature initializes.

***

### skeletonTestId

```ts
readonly skeletonTestId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:158](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L158)

Optional test identifier applied to the loading skeleton.

***

### target

```ts
readonly target: InputSignal<string | null>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:91](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L91)

Stable key of the rail content activated by this action. Omit the target
when a host directive handles the action instead.

***

### testId

```ts
readonly testId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:166](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L166)

Optional stable test identifier applied to the interactive action.

***

### variant

```ts
readonly variant: InputSignal<Variant>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:118](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L118)

Visual Mosaik variant of the action.

***

### visible

```ts
readonly visible: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:134](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L134)

Indicates whether the action participates in the current rail.

## Methods

### onActivate()

```ts
protected onActivate(event): void;
```

Defined in: [libs/ui/src/components/rail/RailActionComponent.ts:189](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionComponent.ts#L189)

Activates the configured target through the generic rail host.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the action button. |

#### Returns

`void`
