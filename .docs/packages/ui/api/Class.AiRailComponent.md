---
title: 'Class: AiRailComponent'
generated: true
editUrl: false
---
# Class: AiRailComponent

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:290](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L290)

Renders a declaratively configured, inline AI interaction inside a drawer rail.

Its prompt box dictates through [VoiceRecorderDirective](Class.VoiceRecorderDirective), so the application provides the
audio recorder and the input devices of `ngpel-core`: `provideAudioRecorder(...)` with a
transcriber, and `provideAudioInputDevices()`.

## Constructors

### Constructor

```ts
new AiRailComponent(): AiRailComponent;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:308](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L308)

Constructs a new AI rail and synchronizes requests with its busy and result sections.

#### Returns

`AiRailComponent`

## Properties

### activeChoice

```ts
protected readonly activeChoice: Signal<AiRailChoiceComponent | null>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:510](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L510)

Currently selected prompt choice.

***

### backLabel

```ts
readonly backLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:377](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L377)

Label of the inline back action.

***

### canSubmitConfiguration

```ts
protected readonly canSubmitConfiguration: Signal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:537](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L537)

Whether the active configurable choice has a complete, valid selection that may be submitted.

***

### canSwapConfiguration

```ts
protected readonly canSwapConfiguration: Signal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:566](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L566)

Whether the configured exchange pair can currently swap its values.

***

### choices

```ts
protected readonly choices: Signal<readonly AiRailChoiceComponent[]>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:502](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L502)

Declaratively supplied headless choices.

***

### configurationValues

```ts
protected readonly configurationValues: Signal<Readonly<Record<string, string>>>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:513](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L513)

Current configurable choice values.

***

### description

```ts
readonly description: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:353](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L353)

Choice section description.

***

### emptyText

```ts
readonly emptyText: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:494](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L494)

Message shown when a completed operation has no result. With a message, a request that ends
without a result opens the result section with it; without one, the rail returns to the
section the request started from.

***

### explanationItems

```ts
readonly explanationItems: InputSignal<readonly string[]>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:369](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L369)

Context-specific explanation points for the AI interaction.

***

### explanationTitle

```ts
readonly explanationTitle: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:361](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L361)

Heading for the contextual explanation shown below the available choices.

***

### fallbackText

```ts
readonly fallbackText: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:468](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L468)

Text displayed for a fallback result.

***

### hasResult

```ts
readonly hasResult: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:409](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L409)

Indicates whether projected result content is available.

***

### header

```ts
readonly header: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:345](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L345)

Choice section headline.

***

### isFallback

```ts
readonly isFallback: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:460](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L460)

Indicates whether the result was produced by a fallback strategy.

***

### isOutdated

```ts
readonly isOutdated: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:441](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L441)

Indicates whether the result no longer matches the current form state.

***

### isPartial

```ts
readonly isPartial: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:476](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L476)

Indicates whether only a partial result is available.

***

### loading

```ts
readonly loading: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:385](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L385)

Indicates whether the feature-owned AI operation is running.

***

### loadingLabel

```ts
readonly loadingLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:393](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L393)

Accessible label for the busy section.

***

### outdatedTestId

```ts
readonly outdatedTestId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:452](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L452)

Test identifier applied to the outdated-result notice.

***

### outdatedText

```ts
readonly outdatedText: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:449](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L449)

Text displayed for an outdated result.

***

### partialText

```ts
readonly partialText: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:484](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L484)

Text displayed for a partial result.

***

### section

```ts
protected readonly section: Signal<AiRailSection>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:521](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L521)

Current inline rail section.

***

### sections

```ts
protected readonly sections: {
  BUSY: "BUSY";
  CHOICES: "CHOICES";
  CONFIGURATION: "CONFIGURATION";
  PROMPT: "PROMPT";
  RESULT: "RESULT";
} = AiRailSection;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:529](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L529)

Exposes section constants to the component template.

#### BUSY

```ts
readonly BUSY: "BUSY" = 'BUSY';
```

#### CHOICES

```ts
readonly CHOICES: "CHOICES" = 'CHOICES';
```

#### CONFIGURATION

```ts
readonly CONFIGURATION: "CONFIGURATION" = 'CONFIGURATION';
```

#### PROMPT

```ts
readonly PROMPT: "PROMPT" = 'PROMPT';
```

#### RESULT

```ts
readonly RESULT: "RESULT" = 'RESULT';
```

***

### sourceLabel

```ts
readonly sourceLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:433](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L433)

Result source label.

***

### statusLabel

```ts
readonly statusLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:417](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L417)

Result status label.

***

### statusVariant

```ts
readonly statusVariant: InputSignal<AiRailBadgeVariant>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:425](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L425)

Result status appearance.

***

### waitingPrompts

```ts
readonly waitingPrompts: InputSignal<readonly string[]>;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:401](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L401)

Typewriter messages displayed while waiting.

## Methods

### canExecuteChoice()

```ts
protected canExecuteChoice(choice): boolean;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:579](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L579)

Returns whether the feature currently accepts one choice.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `choice` | [`AiRailChoiceComponent`](Class.AiRailChoiceComponent) | The declarative choice to check. |

#### Returns

`boolean`

`true` unless the choice is disabled.

***

### changeConfigurationValue()

```ts
protected changeConfigurationValue(key, event): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:642](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L642)

Updates one configurable choice value from a Mosaik selection event.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `key` | `string` |
| `event` | `unknown` |

#### Returns

`void`

***

### onBack()

```ts
protected onBack(event): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:636](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L636)

Returns to the declarative choice list.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the back button. |

#### Returns

`void`

***

### onSelectChoice()

```ts
protected onSelectChoice(event, choice): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:590](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L590)

Selects a declarative choice from its button.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the choice button. |
| `choice` | [`AiRailChoiceComponent`](Class.AiRailChoiceComponent) | The selected choice. |

#### Returns

`void`

***

### onSubmitConfiguration()

```ts
protected onSubmitConfiguration(event): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:611](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L611)

Submits the active configurable choice.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the submit button. |

#### Returns

`void`

***

### onSubmitPrompt()

```ts
protected onSubmitPrompt(detail): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:601](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L601)

Submits the active free-text prompt from the Prompt Box.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `detail` | `IPromptBoxSubmittedEventDetail` | The detail of the Prompt Box `promptSubmitted` event, which does not bubble. |

#### Returns

`void`

***

### onSwapConfiguration()

```ts
protected onSwapConfiguration(event): void;
```

Defined in: [libs/ui/src/components/ai-rail/AiRailComponent.ts:622](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/ai-rail/AiRailComponent.ts#L622)

Exchanges compatible values without changing the other configuration fields.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `event` | `Event` | The click on the swap button. |

#### Returns

`void`
