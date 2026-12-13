---
title: 'Interface: IPagePathLevel'
generated: true
editUrl: false
---
# Interface: IPagePathLevel

Defined in: [libs/ui/src/components/page-path/IPagePathLevel.ts:2](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/IPagePathLevel.ts#L2)

One level of a page path. The last level names the current page.

## Properties

### disabled?

```ts
readonly disabled?: boolean;
```

Defined in: [libs/ui/src/components/page-path/IPagePathLevel.ts:8](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/IPagePathLevel.ts#L8)

Keeps a navigable parent level visible but unavailable.

***

### label

```ts
readonly label: string;
```

Defined in: [libs/ui/src/components/page-path/IPagePathLevel.ts:4](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/IPagePathLevel.ts#L4)

Display label supplied by the feature.

***

### navigate?

```ts
readonly navigate?: (() => void) | null;
```

Defined in: [libs/ui/src/components/page-path/IPagePathLevel.ts:6](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/page-path/IPagePathLevel.ts#L6)

Navigates to this parent level; a level without it is shown as plain text.
