---
title: 'Class: NavDirective'
generated: true
editUrl: false
---
# Class: NavDirective

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:21](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L21)

Attribute directive to bind a generic INavItem / handle to `<mosaik-menu-item/>`.

- For `route:*` → computes active state and navigates.
- For `cmd:` / `ext:` → calls `NavigationManager.execute(item)`.

## Constructors

### Constructor

```ts
new NavDirective(): NavDirective;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:78](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L78)

#### Returns

`NavDirective`

## Properties

### ngpNav

```ts
readonly ngpNav: InputSignal<INavItem | null>;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:31](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L31)

Binds a full navigation item.

***

### ngpNavHandle

```ts
readonly ngpNavHandle: InputSignal<NavHandle | null>;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:35](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L35)

Binds a raw handle directly (overrides item.handle).

***

### ngpNavStrictActive

```ts
readonly ngpNavStrictActive: InputSignal<boolean>;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:39](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L39)

When true, uses strict path comparison for active state.

## Methods

### onClick()

```ts
protected onClick(ev): Promise<void>;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:155](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L155)

Click activates navigation or command.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `ev` | `Event` |

#### Returns

`Promise`\<`void`\>

***

### onKeydown()

```ts
protected onKeydown(ev): Promise<void>;
```

Defined in: [libs/ui/src/directives/nav/NavDirective.ts:183](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/nav/NavDirective.ts#L183)

Keyboard support (Enter / Space).

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `ev` | `KeyboardEvent` |

#### Returns

`Promise`\<`void`\>
