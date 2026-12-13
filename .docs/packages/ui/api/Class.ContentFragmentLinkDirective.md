---
title: 'Class: ContentFragmentLinkDirective'
generated: true
editUrl: false
---
# Class: ContentFragmentLinkDirective

Defined in: [libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts:33](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts#L33)

Builds a same-document fragment link without losing the active application route.

A bare `href="#section"` would resolve against the document root and drop the route the user is
on, so the directive rebuilds the link from the current path and query and only replaces the
fragment. Clicking it activates the outline entry immediately, while the browser's own fragment
navigation does the scrolling. The link follows every completed router navigation, so a route
component the router reuses for another path or query still links to the current one.

## Example

```html
<a ngpContentFragmentLink="billing">Billing</a>
```

## Constructors

### Constructor

```ts
new ContentFragmentLinkDirective(): ContentFragmentLinkDirective;
```

Defined in: [libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts:57](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts#L57)

Constructs a new instance of the `ContentFragmentLinkDirective` class and follows the
router's completed navigations when the application has a router.

#### Returns

`ContentFragmentLinkDirective`

## Properties

### fragmentId

```ts
readonly fragmentId: InputSignal<string>;
```

Defined in: [libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts:78](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts#L78)

Identifier of the registered destination. Without one the link points at the current route
with an empty fragment, which is what a bare marker attribute means.

## Accessors

### href

#### Get Signature

```ts
get protected href(): Signal<string>;
```

Defined in: [libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts:86](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts#L86)

Route-preserving link exposed to the host binding.

##### Returns

`Signal`\<`string`\>

## Methods

### onClick()

```ts
protected onClick(): void;
```

Defined in: [libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts:99](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/content-navigation/ContentFragmentLinkDirective.ts#L99)

Updates the active outline immediately, while native fragment navigation scrolls the page.

#### Returns

`void`
