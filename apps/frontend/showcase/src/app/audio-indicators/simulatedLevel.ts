const CYCLE_IN_TICKS = 160;
const SILENCE_IN_TICKS = 24;
const PEAK_FROM_TICK = 136;

/**
 * The deterministic level of the simulated microphone at one tick, from zero to one.
 *
 * @remarks
 * Every cycle starts with a short silence, continues with speech-like movement from two sine waves and ends with a
 * loud passage that clips, so a listener sees every quality the indicator distinguishes.
 *
 * @param tick The tick counted from the start of the simulation.
 * @returns The normalized level.
 */
export function simulatedLevel(tick: number): number {
    const step = tick % CYCLE_IN_TICKS;
    if (step < SILENCE_IN_TICKS) {
        return 0.02;
    }
    const speech = 0.42 + 0.28 * Math.sin(tick * 0.31) + 0.16 * Math.sin(tick * 1.17);
    const level = step >= PEAK_FROM_TICK ? speech + 0.5 : speech;
    return Math.min(1, Math.max(0, level));
}
