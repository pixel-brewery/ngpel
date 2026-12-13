---
title: 'Class: AiRailChoiceComponent'
generated: true
editUrl: false
---
# Class: AiRailChoiceComponent

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L19)

Declares one headless interaction choice consumed and rendered by an AI rail.

## Constructors

### Constructor

```ts
new AiRailChoiceComponent(): AiRailChoiceComponent;
```

#### Returns

`AiRailChoiceComponent`

## Properties

### configurationExecute

```ts
readonly configurationExecute: OutputEmitterRef<Readonly<Record<string, string>>>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:128](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L128)

Emits the selected configuration values when the rail runs a configurable choice.

***

### configurationFields

```ts
readonly configurationFields: InputSignal<readonly IAiRailChoiceConfigurationField[]>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:90](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L90)

Select fields rendered before a configurable choice executes.

***

### configurationRequireDistinctSwapValues

```ts
readonly configurationRequireDistinctSwapValues: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:101](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L101)

Requires the two exchange fields to have different values before submission.

***

### configurationSubmitLabel

```ts
readonly configurationSubmitLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:95](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L95)

Label of the configurable choice submit action.

***

### configurationSwapFields

```ts
readonly configurationSwapFields: InputSignal<readonly [string, string] | null>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:98](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L98)

Pair of configuration fields whose values the user can exchange.

***

### configurationSwapLabel

```ts
readonly configurationSwapLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:104](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L104)

Accessible label for the exchange action.

***

### description

```ts
readonly description: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:55](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L55)

Supporting choice description.

***

### disabled

```ts
readonly disabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:112](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L112)

Whether the feature currently refuses this choice; the rail disables it and does not run it.

***

### execute

```ts
readonly execute: OutputEmitterRef<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:120](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L120)

Emits the normalized prompt when the rail runs a prompt or action choice; action choices emit an empty prompt.

***

### icon

```ts
readonly icon: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:63](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L63)

Mosaik icon name rendered for the choice.

***

### key

```ts
readonly key: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:28](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L28)

Stable identifier of the choice.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:47](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L47)

Primary choice label.

***

### maximumPromptLength

```ts
readonly maximumPromptLength: InputSignal<number>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:87](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L87)

Maximum prompt length accepted by the feature contract.

***

### minimumPromptLength

```ts
readonly minimumPromptLength: InputSignal<number>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:79](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L79)

Minimum trimmed prompt length required before execution.

***

### promptPlaceholder

```ts
readonly promptPlaceholder: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:71](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L71)

Placeholder displayed when the choice opens the prompt section.

***

### testId

```ts
readonly testId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:31](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L31)

Stable browser-automation contract for the rendered choice.

***

### type

```ts
readonly type: InputSignal<AiRailChoiceType>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts:39](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailChoiceComponent.ts#L39)

Determines whether the choice requests a prompt before execution.
