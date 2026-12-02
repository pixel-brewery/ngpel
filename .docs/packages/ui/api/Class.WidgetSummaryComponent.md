---
title: 'Class: WidgetSummaryComponent'
generated: true
editUrl: false
---
# Class: WidgetSummaryComponent

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:157](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L157)

Presents one prominent widget value with a descriptive label, an optional unit and a hint.

The value scales with the width of the widget rather than with a breakpoint, so the same summary
reads correctly in a one-column tile and in a six-column one. Set `compact` for a widget that
shows several summaries side by side.

It renders a description list, so the label stays associated with its value for assistive
technology even though the value is shown first.

## Example

```html
<ngp-widget-summary label="Open tickets" [value]="openTickets()" unit="today" />
```

## Constructors

### Constructor

```ts
new WidgetSummaryComponent(): WidgetSummaryComponent;
```

#### Returns

`WidgetSummaryComponent`

## Properties

### compact

```ts
readonly compact: InputSignal<boolean>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:202](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L202)

Whether the summary is rendered at the smaller scale used when a widget shows several of
them next to each other.

***

### hint

```ts
readonly hint: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:193](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L193)

Optional secondary text below the label, such as a comparison or denominator.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:166](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L166)

The descriptive label of the value.

***

### unit

```ts
readonly unit: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:190](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L190)

The unit shown next to the value.

***

### value

```ts
readonly value: InputSignal<string>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:174](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L174)

The value, already formatted for display.

***

### valueEffect

```ts
readonly valueEffect: InputSignal<ChangeEffect>;
```

Defined in: [libs/ui/src/widget/components/WidgetSummaryComponent.ts:182](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/widget/components/WidgetSummaryComponent.ts#L182)

How the value moves from one figure to the next, as the theme allows. It changes at once by default.
