---
title: 'Class: PickerCreateActionComponent'
generated: true
editUrl: false
---
# Class: PickerCreateActionComponent

Defined in: [libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts:34](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts#L34)

Sticky primary action rendered above an entity picker list.

## Constructors

### Constructor

```ts
new PickerCreateActionComponent(): PickerCreateActionComponent;
```

#### Returns

`PickerCreateActionComponent`

## Properties

### create

```ts
readonly create: OutputEmitterRef<void>;
```

Defined in: [libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts:59](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts#L59)

Emits when the user requests the entity create workflow.

***

### disabled

```ts
readonly disabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts:51](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts#L51)

Whether the create action is currently unavailable.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts:43](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts#L43)

Label describing the entity create action.

## Methods

### onCreate()

```ts
protected onCreate(event): void;
```

Defined in: [libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts:79](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/picker-create-action/PickerCreateActionComponent.ts#L79)

Requests the create workflow without letting the click reach the picker that hosts the action.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the create button. |

#### Returns

`void`
