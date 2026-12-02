---
title: 'Class: DayStripComponent'
generated: true
editUrl: false
---
# Class: DayStripComponent

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:45](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L45)

Displays a horizontally scrollable day selector.

## Constructors

### Constructor

```ts
new DayStripComponent(): DayStripComponent;
```

#### Returns

`DayStripComponent`

## Properties

### changeEffect

```ts
readonly changeEffect: InputSignal<ChangeEffect>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:93](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L93)

How the displayed date moves from one day to the next, as the theme allows.

***

### displayDate

```ts
readonly displayDate: InputSignal<Date | "today" | null | undefined>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:61](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L61)

The date that is currently displayed in the strip.

***

### selectedDate

```ts
readonly selectedDate: InputSignal<Date | null>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:69](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L69)

The currently selected date.

***

### selectedDateChanged

```ts
readonly selectedDateChanged: OutputEmitterRef<{
  date: Date;
  sender: DayStripComponent;
}>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:101](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L101)

Emits when a day is selected.

***

### showNavigation

```ts
readonly showNavigation: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:77](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L77)

Enables the previous and next navigation buttons.

***

### showToday

```ts
readonly showToday: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:85](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L85)

Enables the button that jumps back to today.

## Accessors

### currentDisplayDate

#### Get Signature

```ts
get protected currentDisplayDate(): Date;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:109](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L109)

Returns the current date shown by the component.

##### Returns

`Date`

***

### selectedDateValue

#### Get Signature

```ts
get protected selectedDateValue(): Date | null;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:125](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L125)

Returns the current selected date.

##### Returns

`Date` \| `null`

***

### today

#### Get Signature

```ts
get protected today(): Date;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:135](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L135)

Returns today's date.

##### Returns

`Date`

## Methods

### formatDisplayDate()

```ts
protected formatDisplayDate(date): string;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:165](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L165)

Formats the display date using the configured application locale.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `date` | `Date` |

#### Returns

`string`

***

### isSameDay()

```ts
protected isSameDay(firstDate, secondDate): boolean;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:148](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L148)

Compares two dates by day only.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `firstDate` | `Date` \| `null` \| `undefined` |
| `secondDate` | `Date` \| `null` \| `undefined` |

#### Returns

`boolean`

***

### onDateSelected()

```ts
protected onDateSelected(date): void;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:174](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L174)

Selects the provided date and emits the change event.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `date` | `Date` |

#### Returns

`void`

***

### onDayChanged()

```ts
protected onDayChanged(direction): void;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:184](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L184)

Changes the visible day in the strip.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `direction` | `ScrollDirection` |

#### Returns

`void`

***

### onSwipeLeft()

```ts
protected onSwipeLeft(): void;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:217](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L217)

Navigates one day forward.

#### Returns

`void`

***

### onSwipeRight()

```ts
protected onSwipeRight(): void;
```

Defined in: [libs/ui/src/components/day-strip/DayStripComponent.ts:208](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/day-strip/DayStripComponent.ts#L208)

Navigates one day backward.

#### Returns

`void`
