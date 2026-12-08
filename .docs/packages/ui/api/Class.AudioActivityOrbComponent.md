---
title: 'Class: AudioActivityOrbComponent'
generated: true
editUrl: false
---
# Class: AudioActivityOrbComponent

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:287](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L287)

Renders the central audio activity surface for listening and speaking experiences.

The consumer owns all audio resources. This component only visualizes a supplied
stream and normalized activity level.

## Constructors

### Constructor

```ts
new AudioActivityOrbComponent(): AudioActivityOrbComponent;
```

#### Returns

`AudioActivityOrbComponent`

## Properties

### activityLevel

```ts
readonly activityLevel: InputSignal<number>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:296](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L296)

Normalized audio activity from zero to one.

***

### ariaLabel

```ts
readonly ariaLabel: InputSignal<string>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:304](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L304)

Accessible description of the currently visualized activity.

***

### audioError

```ts
readonly audioError: OutputEmitterRef<Error>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:312](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L312)

Emits Web Audio or Canvas errors raised by the embedded waveform.

***

### auroraOpacityStyle

```ts
protected readonly auroraOpacityStyle: Signal<string>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:363](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L363)

Opacity used by the audio-reactive aurora.

***

### auroraScaleStyle

```ts
protected readonly auroraScaleStyle: Signal<string>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:375](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L375)

Scale used by the audio-reactive aurora.

***

### compact

```ts
readonly compact: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:315](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L315)

Scales the orb's effects and waveform to fit a compact surface.

***

### iconName

```ts
readonly iconName: InputSignal<string>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:323](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L323)

Mosaik icon rendered in the center of the orb.

***

### mediaStream

```ts
readonly mediaStream: InputSignal<MediaStream | null>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:331](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L331)

Externally owned stream visualized by the embedded waveform.

***

### normalizedActivityLevel

```ts
protected readonly normalizedActivityLevel: Signal<number>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:387](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L387)

Activity level restricted to the supported visual range.

***

### size

```ts
readonly size: InputSignal<string | number>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:339](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L339)

Diameter of the complete orb. Numeric values are interpreted as CSS pixels.

***

### sizeStyle

```ts
protected readonly sizeStyle: Signal<string>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:399](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L399)

CSS size applied to the component root.

***

### state

```ts
readonly state: InputSignal<AudioActivityState>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:347](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L347)

Current visual activity state.

***

### waveformState

```ts
protected readonly waveformState: Signal<AudioActivityWaveformState>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:411](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L411)

Waveform state derived from the richer orb activity state.

***

### waveformStream

```ts
protected readonly waveformStream: Signal<MediaStream | null>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:437](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L437)

The stream the embedded waveform analyses: only while it listens, or holds its last frame while paused. In every
other state the waveform releases the stream and its bars settle.

***

### waveformVisible

```ts
readonly waveformVisible: InputSignal<boolean>;
```

Defined in: [libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts:355](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/components/audio-activity-orb/AudioActivityOrbComponent.ts#L355)

Indicates whether the embedded waveform is rendered.
