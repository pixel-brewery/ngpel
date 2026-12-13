---
title: 'Class: CloseDescendantMenusDirective'
generated: true
editUrl: false
---
# Class: CloseDescendantMenusDirective

Defined in: [libs/ui/src/directives/close-descendant-menus/CloseDescendantMenusDirective.ts:28](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/close-descendant-menus/CloseDescendantMenusDirective.ts#L28)

Closes the Mosaik drop-down menus inside its host, so a contextual menu does not stay open over a
collection row while the row runs its primary action.

The menus close on purpose, the way a person dismisses them: a menu with `dropDownStaysOpen`
closes as well.

## Example

```html
<div ngpCloseDescendantMenus #menus="ngpCloseDescendantMenus" (click)="menus.close(); open(row)">
    <mosaik-drop-down-button label="Actions">…</mosaik-drop-down-button>
</div>
```

## Constructors

### Constructor

```ts
new CloseDescendantMenusDirective(): CloseDescendantMenusDirective;
```

#### Returns

`CloseDescendantMenusDirective`

## Methods

### close()

```ts
close(): void;
```

Defined in: [libs/ui/src/directives/close-descendant-menus/CloseDescendantMenusDirective.ts:42](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/close-descendant-menus/CloseDescendantMenusDirective.ts#L42)

Closes every open drop-down menu inside the host.

#### Returns

`void`
