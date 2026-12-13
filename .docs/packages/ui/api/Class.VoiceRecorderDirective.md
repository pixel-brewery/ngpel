---
title: 'Class: VoiceRecorderDirective'
generated: true
editUrl: false
---
# Class: VoiceRecorderDirective

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:74](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L74)

Connects the Mosaik prompt box voice controls to the audio recorder and transcriber of `ngpel-core`.

The directive keeps ownership of the recording in the core services while Mosaik renders the controls.
A completed transcription is appended to the surrounding Prompt Box and announced through
its normal input event so existing value accessors and listeners observe the dictated text.
The application provides the recorder and the input devices: `provideAudioRecorder(...)` with a
transcriber, and `provideAudioInputDevices()`.

## Example

```html
<mosaik-prompt-box>
    <mosaik-prompt-box-voice-recorder-tool ngpVoiceRecorder />
</mosaik-prompt-box>
```

## Constructors

### Constructor

```ts
new VoiceRecorderDirective(): VoiceRecorderDirective;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:100](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L100)

Creates the Prompt Box voice bridge and synchronizes Core recorder state with Mosaik.

#### Returns

`VoiceRecorderDirective`

## Properties

### enabled

```ts
readonly enabled: InputSignal<boolean>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:147](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L147)

Allows the owning surface to prevent new microphone captures.

***

### failed

```ts
readonly failed: OutputEmitterRef<unknown>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:158](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L158)

Emits recorder or transcription failures for application-level feedback.

***

### transcribed

```ts
readonly transcribed: OutputEmitterRef<string>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:150](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L150)

Emits the completed transcript after updating the surrounding prompt box when present.

## Accessors

### isAcquiring

#### Get Signature

```ts
get isAcquiring(): Signal<boolean>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:137](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L137)

Whether this tool is waiting for access to the microphone.

##### Returns

`Signal`\<`boolean`\>

***

### isActive

#### Get Signature

```ts
get isActive(): Signal<boolean>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:132](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L132)

Whether this tool is acquiring, recording, or transcribing its own audio.

##### Returns

`Signal`\<`boolean`\>

***

### isRecording

#### Get Signature

```ts
get isRecording(): Signal<boolean>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:127](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L127)

Indicates whether this Prompt Box currently owns an active recording.

##### Returns

`Signal`\<`boolean`\>

***

### isTranscribing

#### Get Signature

```ts
get isTranscribing(): Signal<boolean>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:142](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L142)

Whether this tool is converting a stopped recording to text.

##### Returns

`Signal`\<`boolean`\>

## Methods

### onRecorderCancel()

```ts
protected onRecorderCancel(): Promise<void>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:171](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L171)

Cancels the active recording and discards its retained audio.

#### Returns

`Promise`\<`void`\>

***

### onRecorderPause()

```ts
protected onRecorderPause(): void;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:180](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L180)

Pauses the recording owned by this Prompt Box.

#### Returns

`void`

***

### onRecorderResume()

```ts
protected onRecorderResume(): void;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:197](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L197)

Resumes the recording owned by this Prompt Box.

#### Returns

`void`

***

### onRecorderStart()

```ts
protected onRecorderStart(): Promise<void>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:214](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L214)

Starts recording with the last successfully tested browser microphone when available.

#### Returns

`Promise`\<`void`\>

***

### onRecorderStop()

```ts
protected onRecorderStop(): Promise<void>;
```

Defined in: [libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts:223](https://github.com/pixel-brewery/ngpel/blob/main/libs/ui/src/directives/voice-recorder/VoiceRecorderDirective.ts#L223)

Stops, transcribes and writes the dictated text into the surrounding Prompt Box.

#### Returns

`Promise`\<`void`\>
