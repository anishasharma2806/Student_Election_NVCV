// Web Audio buzzer + success chime. No external assets.
let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(
  ac: AudioContext,
  freq: number,
  start: number,
  duration: number,
  type: OscillatorType = "square",
  gainValue = 0.18,
) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  gain.gain.setValueAtTime(0, ac.currentTime + start);
  gain.gain.linearRampToValueAtTime(gainValue, ac.currentTime + start + 0.01);
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    ac.currentTime + start + duration,
  );
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + duration + 0.02);
}

/** A short buzzer followed by a bright ascending success chime. */
export function playVoteSound() {
  const ac = getCtx();
  if (!ac) return;
  // buzzer beep
  tone(ac, 660, 0, 0.12, "square", 0.16);
  // success chime (ascending major triad)
  tone(ac, 784, 0.14, 0.18, "sine", 0.2);
  tone(ac, 988, 0.3, 0.18, "sine", 0.2);
  tone(ac, 1319, 0.46, 0.3, "sine", 0.22);
}

/** Unlock audio on first user gesture (browsers require interaction). */
export function primeAudio() {
  getCtx();
}
