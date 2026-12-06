---
title: 'Class: CollectionListComponent\<T\>'
generated: true
editUrl: false
---
# Class: CollectionListComponent\<T\>

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:230](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L230)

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

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:308](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L308)

Whether rows glide to their new places when the list changes, as the theme allows.

***

### compact

```ts
readonly compact: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:300](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L300)

Renders full-width Mosaik rows and holds the footer inside the list.

***

### contextMenu

```ts
readonly contextMenu: InputSignal<
  | ContextMenuComponent<T>
| undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:317](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L317)

Adds an actions button and right-click handling to each managed row.

***

### contextMenuLabel

```ts
readonly contextMenuLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:320](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L320)

Label for each visible context-menu trigger.

***

### emptyTemplate

```ts
protected readonly emptyTemplate: Signal<TemplateRef<unknown> | undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:353](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L353)

Caller-provided empty-state template.

***

### heading

```ts
readonly heading: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:262](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L262)

Summary heading displayed above the collection.

***

### headingIcon

```ts
readonly headingIcon: InputSignal<string | undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:270](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L270)

Optional resolved Mosaik icon data displayed before the heading.

***

### headingIconVariant

```ts
readonly headingIconVariant: InputSignal<Variant>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:278](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L278)

Visual variant of the optional heading icon.

***

### isLoading

```ts
readonly isLoading: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:297](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L297)

Replaces rows with loading placeholders and marks the list as busy.

***

### itemActivated

```ts
readonly itemActivated: OutputEmitterRef<T>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:323](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L323)

Emits the item activated in managed-row mode.

***

### itemKey

```ts
readonly itemKey: InputSignal<(item) => string | number>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:254](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L254)

Resolves the stable key used to track each item.

***

### items

```ts
readonly items: InputSignal<readonly T[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:246](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L246)

Ordered collection items.

***

### itemTemplate

```ts
protected readonly itemTemplate: Signal<
  | TemplateRef<ICollectionListItemContext<T>>
| undefined>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:342](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L342)

Caller-provided row template.

***

### itemTestIdPrefix

```ts
readonly itemTestIdPrefix: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:311](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L311)

Prefix for test identifiers on managed rows and their actions.

***

### listLabel

```ts
readonly listLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:294](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L294)

Accessible name of the scrolling result list.

***

### managedRows

```ts
protected readonly managedRows: Signal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:326](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L326)

Supplying a context menu opts into the managed Mosaik row contract.

***

### menuOptionActivated

```ts
readonly menuOptionActivated: OutputEmitterRef<ICollectionListMenuSelection>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:334](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L334)

Emits the menu and option identifiers activated by the user.

***

### menus

```ts
readonly menus: InputSignal<readonly ICollectionListMenu[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:286](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L286)

Menus displayed beside the collection heading.

***

### placeholders

```ts
protected readonly placeholders: Signal<number[]>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:232](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L232)

***

### useManagedRows

```ts
readonly useManagedRows: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:314](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L314)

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

Defined in: [libs/ui/src/components/collection-list/CollectionListComponent.ts:367](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/collection-list/CollectionListComponent.ts#L367)

Emits one menu selection and closes its dropdown.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `menuId` | `string` | Identifier of the owning menu. |
| `optionId` | `string` | Identifier of the activated option. |
| `menuButton` | `DropDownButtonComponent` | Dropdown button that owns the activated option. |

#### Returns

`void`
