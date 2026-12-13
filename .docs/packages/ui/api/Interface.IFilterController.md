---
title: 'Interface: IFilterController'
generated: true
editUrl: false
---
# Interface: IFilterController

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:15](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L15)

Controller for list filter visibility, application and saved filters.

## Properties

### activeFilters

```ts
readonly activeFilters: Signal<FilterValues>;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:19](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L19)

Active filter values.

***

### isFilterActive

```ts
readonly isFilterActive: Signal<boolean>;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:29](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L29)

Whether a filter is active.

***

### isFilterVisible

```ts
readonly isFilterVisible: Signal<boolean>;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:24](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L24)

Whether the filter panel is visible.

***

### savedFilters

```ts
readonly savedFilters: Signal<readonly ISavedFilter[]>;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:34](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L34)

Persisted saved filters.

## Methods

### applyFilter()

```ts
applyFilter(values): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:51](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L51)

Applies filter values and persists them as the live preference when one is configured.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `values` | [`FilterValues`](TypeAlias.FilterValues) | The filter values to apply; an empty object clears the filter. |

#### Returns

`void`

***

### applySavedFilter()

```ts
applySavedFilter(id): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:65](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L65)

Opens the filter panel and applies a saved filter; an unknown identifier is ignored.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | The identifier of the saved filter. |

#### Returns

`void`

***

### closeFilter()

```ts
closeFilter(): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:44](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L44)

Closes the filter panel; closing an already closed panel has no effect.

#### Returns

`void`

***

### deleteSavedFilter()

```ts
deleteSavedFilter(id): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:72](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L72)

Deletes a saved filter.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `id` | `string` | The identifier of the saved filter. |

#### Returns

`void`

***

### saveFilter()

```ts
saveFilter(request): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:58](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L58)

Saves filter values under a name.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `request` | [`ISavedFilterCreateRequest`](Interface.ISavedFilterCreateRequest) | The name and values to save. |

#### Returns

`void`

***

### toggleFilter()

```ts
toggleFilter(): void;
```

Defined in: [libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts:39](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/filter-bar/saved-filters/IFilterController.ts#L39)

Toggles the filter panel.

#### Returns

`void`
