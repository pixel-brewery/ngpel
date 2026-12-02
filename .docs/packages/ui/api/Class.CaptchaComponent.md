---
title: 'Class: CaptchaComponent'
generated: true
editUrl: false
---
# Class: CaptchaComponent

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:121](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L121)

Captcha component rendering a generated question with three answer options.

## Implements

- `OnInit`
- `ControlValueAccessor`

## Constructors

### Constructor

```ts
new CaptchaComponent(): CaptchaComponent;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:142](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L142)

Constructs a new instance of the `CaptchaComponent` class.

#### Returns

`CaptchaComponent`

## Properties

### celebrate

```ts
readonly celebrate: InputSignalWithTransform<boolean, unknown>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:236](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L236)

Whether the verified state celebrates with a burst, as the theme allows.

***

### challengeChange

```ts
readonly challengeChange: OutputEmitterRef<ICaptchaChallenge>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:180](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L180)

Emitted when a new challenge is generated.

***

### disabled

```ts
readonly disabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:220](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L220)

Disables answer selection.

***

### id

```ts
readonly id: InputSignal<string | null>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:204](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L204)

Unique identifier for the component.

***

### invalidEvent

```ts
readonly invalidEvent: OutputEmitterRef<ICaptchaInvalidEvent>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:169](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L169)

Emitted when verification fails.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:212](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L212)

Optional label text displayed above the captcha.

***

### maxValue

```ts
readonly maxValue: InputSignal<number>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:252](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L252)

Maximum number for challenge operands.

***

### minValue

```ts
readonly minValue: InputSignal<number>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:244](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L244)

Minimum number for challenge operands.

***

### operators

```ts
readonly operators: InputSignal<readonly CaptchaOperator[]>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:260](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L260)

Operators to use for challenges.

***

### readonly

```ts
readonly readonly: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:228](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L228)

Marks control as readonly.

***

### resolvedId

```ts
protected readonly resolvedId: Signal<string>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:268](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L268)

Resolved unique identifier.

***

### retryEvent

```ts
readonly retryEvent: OutputEmitterRef<void>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:172](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L172)

Emitted after the user requests a fresh security question.

***

### value

```ts
readonly value: ModelSignal<number | null>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:196](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L196)

Selected answer value for Signal Forms integration.

***

### verifiedChange

```ts
readonly verifiedChange: OutputEmitterRef<boolean>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:188](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L188)

Emitted when verified state changes.

***

### verifiedEvent

```ts
readonly verifiedEvent: OutputEmitterRef<ICaptchaVerifiedEvent>;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:161](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L161)

Emitted when verification succeeds.

## Accessors

### challenge

#### Get Signature

```ts
get challenge(): ICaptchaChallenge | null;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:279](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L279)

Current captcha challenge.

##### Returns

[`ICaptchaChallenge`](Interface.ICaptchaChallenge) \| `null`

***

### intl

#### Get Signature

```ts
get intl(): CaptchaComponentIntl;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:319](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L319)

Internationalization labels used by the captcha.

##### Returns

[`CaptchaComponentIntl`](Class.CaptchaComponentIntl)

***

### isInvalidAnswer

#### Get Signature

```ts
get isInvalidAnswer(): boolean;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:309](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L309)

Indicates whether the last answer was invalid.

##### Returns

`boolean`

***

### state

#### Get Signature

```ts
get state(): CaptchaState;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:289](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L289)

Current component state.

##### Returns

[`CaptchaState`](TypeAlias.CaptchaState)

***

### verified

#### Get Signature

```ts
get verified(): boolean;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:299](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L299)

Indicates whether the captcha has been verified.

##### Returns

`boolean`

## Methods

### registerOnChange()

```ts
registerOnChange(fn): void;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:488](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L488)

Registers a callback for value changes.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | (`value`) => `void` | The callback function. |

#### Returns

`void`

#### Implementation of

`ControlValueAccessor.registerOnChange`

***

### registerOnTouched()

```ts
registerOnTouched(fn): void;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:498](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L498)

Registers a callback for touch events.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | () => `void` | The callback function. |

#### Returns

`void`

#### Implementation of

`ControlValueAccessor.registerOnTouched`

***

### retry()

```ts
retry(): void;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:371](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L371)

Generates a new challenge and resets the state.

#### Returns

`void`

***

### validate()

```ts
validate(answer): void;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:333](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L333)

Validates selected answer and emits result.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `answer` | `number` | Selected answer option. |

#### Returns

`void`

***

### writeValue()

```ts
writeValue(value): void;
```

Defined in: [libs/ui/src/components/captcha/CaptchaComponent.ts:473](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/captcha/CaptchaComponent.ts#L473)

Writes a new value from the form model.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `number` \| `null` | The value to write. |

#### Returns

`void`

#### Implementation of

`ControlValueAccessor.writeValue`
