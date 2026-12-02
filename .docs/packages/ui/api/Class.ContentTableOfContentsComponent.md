---
title: 'Class: ContentTableOfContentsComponent'
generated: true
editUrl: false
---
# Class: ContentTableOfContentsComponent

Defined in: [libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts:146](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts#L146)

Renders an accessible fragment-link navigation for registered page content.

## Constructors

### Constructor

```ts
new ContentTableOfContentsComponent(): ContentTableOfContentsComponent;
```

#### Returns

`ContentTableOfContentsComponent`

## Properties

### label

```ts
readonly label: InputSignal<string>;
```

Defined in: [libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts:158](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts#L158)

Accessible label and visible heading for the navigation.

***

### orientation

```ts
readonly orientation: InputSignal<"horizontal" | "vertical">;
```

Defined in: [libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts:166](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts#L166)

Layout direction used by the surrounding shell.

## Accessors

### activeItemId

#### Get Signature

```ts
get protected activeItemId(): Signal<string | null>;
```

Defined in: [libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts:194](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts#L194)

Destination currently represented by the viewport.

##### Returns

`Signal`\<`string` \| `null`\>

***

### items

#### Get Signature

```ts
get protected items(): Signal<readonly IContentNavigationItem[]>;
```

Defined in: [libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts:184](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentTableOfContentsComponent.ts#L184)

Registered destinations visible to the template.

##### Returns

`Signal`\<readonly [`IContentNavigationItem`](Interface.IContentNavigationItem)[]\>
