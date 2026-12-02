---
title: 'Class: GlidingIndicatorDirective'
generated: true
editUrl: false
---
# Class: GlidingIndicatorDirective

Defined in: [libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts:22](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts#L22)

Measures the active descendant of the host, so one shared indicator can glide from the previous to the next one
instead of every descendant painting its own.

The directive only measures. It writes the box of the active descendant as the custom properties
`--ngp-indicator-x`, `--ngp-indicator-y`, `--ngp-indicator-width` and `--ngp-indicator-height` on the host and sets
`data-ngp-indicator`. While the indicator appears, `data-ngp-indicator-instant` keeps it from gliding in from
nowhere. How the indicator looks and moves belongs to the stylesheet of the component.

## Constructors

### Constructor

```ts
new GlidingIndicatorDirective(): GlidingIndicatorDirective;
```

Defined in: [libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts:38](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts#L38)

Measures again whenever the active descendant, the selector or a size changes.

#### Returns

`GlidingIndicatorDirective`

## Properties

### active

```ts
readonly active: InputSignal<unknown>;
```

Defined in: [libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts:58](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts#L58)

Identity of the active descendant. The indicator moves when it changes.

***

### target

```ts
readonly target: InputSignal<string>;
```

Defined in: [libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts:61](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/gliding-indicator/GlidingIndicatorDirective.ts#L61)

CSS selector of the active descendant inside the host.
