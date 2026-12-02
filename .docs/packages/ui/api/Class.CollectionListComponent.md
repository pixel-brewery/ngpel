---
title: 'Class: CollectionListComponent\<T\>'
generated: true
editUrl: false
---
# Class: CollectionListComponent\<T\>

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:234](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L234)

Renders a collection heading and menus above caller-templated rows in one scrolling region.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | Collection item type. |

## Constructors

### Constructor

```ts
new CollectionListComponent<T>(): CollectionListComponent<T>;
```

#### Returns

`CollectionListComponent`\<`T`\>

## Properties

### animateChanges

```ts
readonly animateChanges: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:312](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L312)

Whether rows glide to their new places when the list changes, as the theme allows.

***

### compact

```ts
readonly compact: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:304](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L304)

Renders full-width Mosaik rows and holds the footer inside the list.

***

### contextMenu

```ts
readonly contextMenu: InputSignal<
  | ContextMenuComponent<T>
| undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:321](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L321)

Adds an actions button and right-click handling to each managed row.

***

### contextMenuLabel

```ts
readonly contextMenuLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:324](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L324)

Label for each visible context-menu trigger.

***

### emptyTemplate

```ts
protected readonly emptyTemplate: Signal<TemplateRef<unknown> | undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:357](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L357)

Caller-provided empty-state template.

***

### heading

```ts
readonly heading: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:266](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L266)

Summary heading displayed above the collection.

***

### headingIcon

```ts
readonly headingIcon: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:274](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L274)

Optional resolved Mosaik icon data displayed before the heading.

***

### headingIconVariant

```ts
readonly headingIconVariant: InputSignal<Variant>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:282](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L282)

Visual variant of the optional heading icon.

***

### isLoading

```ts
readonly isLoading: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:301](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L301)

Replaces rows with loading placeholders and marks the list as busy.

***

### itemActivated

```ts
readonly itemActivated: OutputEmitterRef<T>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:327](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L327)

Emits the item activated in managed-row mode.

***

### itemKey

```ts
readonly itemKey: InputSignal<(item) => string | number>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:258](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L258)

Resolves the stable key used to track each item.

***

### items

```ts
readonly items: InputSignal<readonly T[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:250](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L250)

Ordered collection items.

***

### itemTemplate

```ts
protected readonly itemTemplate: Signal<
  | TemplateRef<ICollectionListItemContext<T>>
| undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:346](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L346)

Caller-provided row template.

***

### itemTestIdPrefix

```ts
readonly itemTestIdPrefix: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:315](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L315)

Prefix for test identifiers on managed rows and their actions.

***

### listLabel

```ts
readonly listLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:298](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L298)

Accessible name of the scrolling result list.

***

### managedRows

```ts
protected readonly managedRows: Signal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:330](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L330)

Supplying a context menu opts into the managed Mosaik row contract.

***

### menuOptionActivated

```ts
readonly menuOptionActivated: OutputEmitterRef<ICollectionListMenuSelection>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:338](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L338)

Emits the menu and option identifiers activated by the user.

***

### menus

```ts
readonly menus: InputSignal<readonly ICollectionListMenu[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:290](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L290)

Menus displayed beside the collection heading.

***

### placeholders

```ts
protected readonly placeholders: Signal<number[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:236](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L236)

***

### useManagedRows

```ts
readonly useManagedRows: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:318](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L318)

Gives each item a Mosaik row. Project its contents rather than a list item when enabled.

## Methods

### onMenuOptionActivated()

```ts
protected onMenuOptionActivated(
   menuId,
   optionId,
   menuButton
): void;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:371](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L371)

Emits one menu selection and closes its dropdown.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `menuId` | `string` | Identifier of the owning menu. |
| `optionId` | `string` | Identifier of the activated option. |
| `menuButton` | `DropDownButtonComponent` | Dropdown button that owns the activated option. |

#### Returns

`void`
