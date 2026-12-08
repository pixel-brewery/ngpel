/**
 * The state of the waveform embedded in the audio activity orb: `listening` analyses the stream, `processing` shows the
 * busy crest, `paused` holds the last frame, and `idle` or `error` let the bars settle.
 *
 * @internal
 */
export type AudioActivityWaveformState = 'error' | 'idle' | 'listening' | 'paused' | 'processing';
