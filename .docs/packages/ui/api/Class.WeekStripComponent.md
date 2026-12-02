---
title: 'Class: WeekStripComponent'
generated: true
editUrl: false
---
# Class: WeekStripComponent

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:194](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L194)

Displays one controlled calendar-week row inside a week panel.

## Constructors

### Constructor

```ts
new WeekStripComponent(): WeekStripComponent;
```

#### Returns

`WeekStripComponent`

## Properties

### compactDays

```ts
readonly compactDays: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:220](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L220)

Uses a compact day cell with fixed rows for month, date and event marker.

***

### dateKey

```ts
protected readonly dateKey: (value) => string | undefined = toCalendarDate;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:222](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L222)

Formats the local calendar day shown by a date control as `YYYY-MM-DD`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `Date` | Date from the control. |

#### Returns

`string` \| `undefined`

The calendar day or `undefined` for an invalid date.

***

### dateSelected

```ts
readonly dateSelected: OutputEmitterRef<Date>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:278](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L278)

Emits the selected calendar date.

***

### disabled

```ts
readonly disabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:270](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L270)

Whether day selection is disabled.

***

### displayDate

```ts
readonly displayDate: InputSignal<Date>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:230](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L230)

Date contained by the represented week.

***

### events

```ts
readonly events: InputSignal<readonly Date[]>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:254](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L254)

Calendar dates carrying an event marker.

***

### firstDayOfWeek

```ts
readonly firstDayOfWeek: InputSignal<DayOfWeek>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:246](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L246)

First day of the represented week.

***

### locale

```ts
readonly locale: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:217](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L217)

Overrides the locale used for day and month names.

***

### selectedDate

```ts
readonly selectedDate: InputSignal<Date | null>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:238](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L238)

Currently selected calendar date.

***

### selectedKey

```ts
protected readonly selectedKey: Signal<string | null | undefined>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:287](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L287)

Identity of the selected day while this week shows it.

***

### showWeekNumber

```ts
readonly showWeekNumber: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:262](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L262)

Indicates whether the week-number column is visible.

***

### weekDates

```ts
protected readonly weekDates: Signal<readonly Date[]>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:292](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L292)

***

### weekNumber

```ts
protected readonly weekNumber: Signal<number>;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:300](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L300)

ISO week number for the represented week.

## Methods

### formatDateLabel()

```ts
protected formatDateLabel(date): string;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:313](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L313)

Formats a complete accessible date label.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Date to format. |

#### Returns

`string`

Localized accessible label.

***

### formatMonthLabel()

```ts
protected formatMonthLabel(date): string;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:324](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L324)

Formats the month label shown at a month boundary.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Date to format. |

#### Returns

`string`

Localized short month or an empty label.

***

### isEventDate()

```ts
protected isEventDate(date): boolean;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:339](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L339)

Indicates whether the provided date carries an event marker.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Date to inspect. |

#### Returns

`boolean`

Whether the exact calendar day is marked.

***

### isSelectedDate()

```ts
protected isSelectedDate(date): boolean;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:350](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L350)

Indicates whether the provided date is selected.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Date to inspect. |

#### Returns

`boolean`

Whether the date is selected.

***

### isToday()

```ts
protected isToday(date): boolean;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:361](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L361)

Indicates whether the provided date is today.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Date to inspect. |

#### Returns

`boolean`

Whether the date is today.

***

### onDateSelected()

```ts
protected onDateSelected(date): void;
```

Defined in: [libs/ui/src/components/week-strip/WeekStripComponent.ts:371](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/week-strip/WeekStripComponent.ts#L371)

Emits a defensive copy of the selected date.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `date` | `Date` | Selected date. |

#### Returns

`void`
