---
title: 'Class: UserSelectDirective'
generated: true
editUrl: false
---
# Class: UserSelectDirective

Defined in: [libs/ui/src/directives/user-select/UserSelectDirective.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/user-select/UserSelectDirective.ts#L19)

Reports the selections the person makes on a Mosaik select and ignores those that only mirror
its bound value, such as the ones Mosaik emits while it reconciles items or after the host
changes the value.

## Constructors

### Constructor

```ts
new UserSelectDirective(): UserSelectDirective;
```

Defined in: [libs/ui/src/directives/user-select/UserSelectDirective.ts:33](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/user-select/UserSelectDirective.ts#L33)

Subscribes to the owning Mosaik select for the directive lifetime.

#### Returns

`UserSelectDirective`

## Properties

### userSelected

```ts
readonly userSelected: OutputEmitterRef<string>;
```

Defined in: [libs/ui/src/directives/user-select/UserSelectDirective.ts:56](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/user-select/UserSelectDirective.ts#L56)

Emits user-originated selections.
