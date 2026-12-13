---
title: 'Class: SignalPipe\<TValue\>'
generated: true
editUrl: false
---
# Class: SignalPipe\<TValue\>

Defined in: [libs/ui/src/pipes/signals/SignalPipe.ts:20](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/pipes/signals/SignalPipe.ts#L20)

Wraps a template expression in a signal, so a plain value can be handed to an input, a directive
or a helper that expects one: `<ngp-chart [series]="rows() | ngpSignal" />`.

A value that already is a signal is passed through unchanged. A plain value is written into one
signal the pipe keeps, so the consumer sees a stable reference and merely a new value whenever
the expression changes. The pipe is impure by necessity: a pure pipe would not run again for a
changed value once the reference stayed the same. The new value is written outside the
template's reactive context, because Angular forbids signal writes while it renders.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-tvalue"></a> `TValue` | `unknown` |

## Implements

- `PipeTransform`

## Constructors

### Constructor

```ts
new SignalPipe<TValue>(): SignalPipe<TValue>;
```

#### Returns

`SignalPipe`\<`TValue`\>

## Methods

### transform()

```ts
transform<TResult>(value): Signal<TResult>;
```

Defined in: [libs/ui/src/pipes/signals/SignalPipe.ts:38](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/pipes/signals/SignalPipe.ts#L38)

Returns `value` as a signal. The value type is inferred per call, so a template keeps the type
of the expression it passes in.

#### Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-tresult"></a> `TResult` | The type of the value. |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `TResult` \| `Signal`\<`TResult`\> | The signal to pass through, or the plain value to wrap. |

#### Returns

`Signal`\<`TResult`\>

The signal carrying the value.

#### Implementation of

`PipeTransform.transform`
