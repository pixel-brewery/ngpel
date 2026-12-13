---
title: 'Function: createFilterController()'
generated: true
editUrl: false
---
# Function: createFilterController()

```ts
function createFilterController(config): IFilterController;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/createFilterController.ts:145](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/createFilterController.ts#L145)

Creates the shared controller for list filter interactions. Create in the host's injection context,
for example in a field initializer of the presenter or component that owns the list.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | [`IFilterControllerConfig`](Interface.IFilterControllerConfig) | Controller configuration. |

## Returns

[`IFilterController`](Interface.IFilterController)

The filter controller.
