---
title: 'Class: PagePathOutletComponent'
generated: true
editUrl: false
---
# Class: PagePathOutletComponent

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:268](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L268)

Renders the current page path as a breadcrumb or a compact parent and title.

## Constructors

### Constructor

```ts
new PagePathOutletComponent(): PagePathOutletComponent;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:290](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L290)

#### Returns

`PagePathOutletComponent`

## Properties

### animateLevels

```ts
readonly animateLevels: InputSignalWithTransform<boolean, unknown>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:323](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L323)

Animates path changes when the application supplies Mosaik's AnimationPlayer.

***

### ariaLabel

```ts
readonly ariaLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:317](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L317)

Accessible name for the page path navigation.

***

### backLabel

```ts
readonly backLabel: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:319](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L319)

Optional accessible label for the compact back action. In header layout, {0} inserts the parent label.

***

### compact

```ts
readonly compact: InputSignal<boolean | null>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:327](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L327)

Overrides the application's compact breakpoint.

***

### current

```ts
readonly current: Signal<IPagePathLevel | null>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:331](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L331)

Current page, or null before a page declares a path.

***

### displayedLevels

```ts
protected readonly displayedLevels: Signal<readonly IPagePathLevel[]>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:337](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L337)

***

### headerLayout

```ts
readonly headerLayout: InputSignalWithTransform<boolean, unknown>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:321](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L321)

Opts into the header layout with truncating breadcrumbs and a two-line compact title.

***

### isCompact

```ts
readonly isCompact: Signal<boolean>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:335](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L335)

Whether only the immediate parent and current page are displayed.

***

### isLoading

```ts
readonly isLoading: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:325](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L325)

Whether the view is transitioning and needs a loading placeholder.

***

### levels

```ts
readonly levels: Signal<readonly IPagePathLevel[]>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:329](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L329)

Live levels registered by the active page.

***

### parent

```ts
readonly parent: Signal<IPagePathLevel | null>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:333](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L333)

Immediate parent of the current page.

***

### trail

```ts
protected readonly trail: Signal<{
  key: string | number;
  level: IPagePathLevel;
}[]>;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:338](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L338)

## Methods

### activate()

```ts
protected activate(
   event,
   level,
   current?
): void;
```

Defined in: [libs/ui/src/components/page-path/PagePathOutletComponent.ts:360](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/PagePathOutletComponent.ts#L360)

Navigates to an available parent level.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `event` | `Event` | `undefined` | The click or Enter key on the level. |
| `level` | [`IPagePathLevel`](Interface.IPagePathLevel) | `undefined` | The activated level. |
| `current?` | `boolean` | `false` | Whether the level names the current page. |

#### Returns

`void`
