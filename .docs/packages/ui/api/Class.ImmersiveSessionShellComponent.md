---
title: 'Class: ImmersiveSessionShellComponent'
generated: true
editUrl: false
---
# Class: ImmersiveSessionShellComponent

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:385](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L385)

Provides a responsive, business-agnostic shell for immersive sessions.

The shell fills its container and adapts to that container's size, not to the viewport: give it
a container with a height — a full-height route outlet for a full-screen session, a dialog or a
frame of a page for an embedded one. Its narrow layouts start below 64rem and 40rem (orb layout:
60rem and 37.5rem) of its own width, so a consumer that swaps the transcript rail for a sheet
decides by the same width.

The component owns layout, phase presentation, rail attachment and modal focus. The consumer
controls session state, dismissal and all projected actions.

## Constructors

### Constructor

```ts
new ImmersiveSessionShellComponent(): ImmersiveSessionShellComponent;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:403](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L403)

Maintains focus when a phase or modal overlay changes which content is reachable.

#### Returns

`ImmersiveSessionShellComponent`

## Properties

### ariaLabel

```ts
readonly ariaLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:445](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L445)

Accessible name for the complete immersive session surface.

***

### effectiveRailState

```ts
protected readonly effectiveRailState: Signal<ImmersiveSessionRailState>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:498](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L498)

***

### idleDetectionEnabled

```ts
protected readonly idleDetectionEnabled: Signal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:504](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L504)

***

### idleEnabled

```ts
readonly idleEnabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:457](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L457)

Allows shell controls to fade during inactivity in the live phase on hover-capable devices.

***

### idleHoldSelector

```ts
protected readonly idleHoldSelector: Signal<string>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:505](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L505)

***

### layout

```ts
readonly layout: InputSignal<"standard" | "orb">;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:451](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L451)

Uses the stage centered on a persistent orb with animated phase and rail transitions.

***

### modal

```ts
readonly modal: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:460](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L460)

Enables modal semantics, automatic focus capture, trapping and focus restoration.

***

### orbLayout

```ts
protected readonly orbLayout: Signal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:502](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L502)

***

### orbPreflightTransform

```ts
protected readonly orbPreflightTransform: Signal<string | null>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:503](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L503)

***

### overlayAriaLabel

```ts
readonly overlayAriaLabel: InputSignal<string | null>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:493](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L493)

Accessible overlay name. Defaults to the shell's accessible name.

***

### overlayDismissed

```ts
readonly overlayDismissed: OutputEmitterRef<void>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:496](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L496)

Requests dismissal after Escape or a backdrop click.

***

### overlayOpen

```ts
readonly overlayOpen: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:490](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L490)

Controls the projected overlay and makes the underlying shell inert while open.

***

### phase

```ts
readonly phase: InputSignal<ImmersiveSessionPhase>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:448](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L448)

Shows the preparation slot during preflight and the stage during connection, live and completion.

***

### preflightVisible

```ts
protected readonly preflightVisible: Signal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:501](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L501)

***

### railAriaLabel

```ts
readonly railAriaLabel: InputSignal<string | null>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:479](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L479)

Optional accessible name for the contextual rail.

***

### railAttached

```ts
protected readonly railAttached: Signal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:500](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L500)

***

### railOpen

```ts
readonly railOpen: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:468](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L468)

Indicates whether the contextual rail is currently rendered.

***

### railState

```ts
readonly railState: InputSignal<
  | ImmersiveSessionRailState
| undefined>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:471](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L471)

Explicit rail state. When supplied, the rail retains its content while closed.

***

### railVisible

```ts
protected readonly railVisible: Signal<boolean>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:499](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L499)

***

### railWidth

```ts
readonly railWidth: InputSignal<string | number>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:487](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L487)

Preferred rail width. Numeric values are interpreted as CSS pixels.

***

### railWidthStyle

```ts
protected readonly railWidthStyle: Signal<string>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:516](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L516)

CSS width derived from the public rail-width input.

***

### registerModalLayer

```ts
readonly registerModalLayer: InputSignal<((host) => () => void) | undefined>;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:454](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L454)

Registers the modal host in an application-owned layer and returns its cleanup.

## Methods

### requestOverlayDismissal()

```ts
protected requestOverlayDismissal(event?): void;
```

Defined in: [libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts:522](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/immersive-session-shell/ImmersiveSessionShellComponent.ts#L522)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `event?` | `Event` |

#### Returns

`void`
