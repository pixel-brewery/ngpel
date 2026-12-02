---
title: 'Class: NavigationMenuItemComponent'
generated: true
editUrl: false
---
# Class: NavigationMenuItemComponent

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:95](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L95)

Application navigation item backed by a Mosaik menu item.

The compact state removes only the visual label. The accessible name remains
attached to the interactive Mosaik element and is also exposed as a tooltip.

## Constructors

### Constructor

```ts
new NavigationMenuItemComponent(): NavigationMenuItemComponent;
```

#### Returns

`NavigationMenuItemComponent`

## Properties

### badge

```ts
readonly badge: InputSignal<string | number | null>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:144](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L144)

Number or short text shown at the end of the item. Nothing is shown without it.

***

### badgeEffect

```ts
readonly badgeEffect: InputSignal<ChangeEffect>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:160](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L160)

How the badge moves from one value to the next. Digits roll by default, as the theme allows.

***

### badgeLabel

```ts
protected readonly badgeLabel: Signal<string | null>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:178](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L178)

***

### badgeVariant

```ts
readonly badgeVariant: InputSignal<Variant>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:152](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L152)

Color of the badge.

***

### compact

```ts
readonly compact: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:120](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L120)

Whether the item is displayed without a visual label.

***

### item

```ts
readonly item: InputSignal<INavItem>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:128](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L128)

Navigation item executed by the underlying navigation directive.

***

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:136](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L136)

Already translated visual and accessible label.

***

### menuMode

```ts
readonly menuMode: InputSignal<"inline" | undefined>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:176](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L176)

Enables Mosaik's inline submenu behavior for expanded parent items.

***

### progress

```ts
readonly progress: InputSignal<number | null>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:168](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L168)

Progress of the item from 0 to 1, shown as a fill behind its content. No fill is shown without it.

## Accessors

### elementRef

#### Get Signature

```ts
get elementRef(): ElementRef<HTMLElement>;
```

Defined in: [libs/ui/src/components/navigation/NavigationMenuItemComponent.ts:110](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/navigation/NavigationMenuItemComponent.ts#L110)

Element reference used by contextual hover actions.

##### Returns

`ElementRef`\<`HTMLElement`\>
