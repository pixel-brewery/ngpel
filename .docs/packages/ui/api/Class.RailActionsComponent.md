---
title: 'Class: RailActionsComponent'
generated: true
editUrl: false
---
# Class: RailActionsComponent

Defined in: [libs/ui/src/components/rail/RailActionsComponent.ts:37](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionsComponent.ts#L37)

Groups the compact actions displayed in a rail's initial state.

The actions slide in through Mosaik's `mosaikAnimate`, so the application registers its
animations with `provideAnimate()` from `@pixel-brewery/mosaik-elements-angular/cdk/animations`.

## Constructors

### Constructor

```ts
new RailActionsComponent(): RailActionsComponent;
```

#### Returns

`RailActionsComponent`

## Properties

### floatingActions

```ts
protected readonly floatingActions: Signal<boolean> | (() => false);
```

Defined in: [libs/ui/src/components/rail/RailActionsComponent.ts:41](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/rail/RailActionsComponent.ts#L41)
