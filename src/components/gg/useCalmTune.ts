import { useEffect } from "react";

// C major pentatonic, two soft octaves.
const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

/** Plays a very soft, slow wind-chime melody while `enabled` is true. */
export function useCalmTune(enabled: boolean) {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;

    let ctx: AudioContext;
    try {
      ctx = new Ctor();
    } catch {
      return;
    }
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.2);

    let index = 2;
    const chime = () => {
      if (ctx.state !== "running") return;
      const step = [-2, -1, 1, 1, 2][Math.floor(Math.random() * 5)] ?? 1;
      index = Math.min(NOTES.length - 1, Math.max(0, index + step));
      const freq = NOTES[index] ?? 659.25;
      const now = ctx.currentTime;
      for (const [mult, level] of [
        [1, 0.09],
        [2, 0.025],
      ] as const) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq * mult;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(level, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
        osc.connect(gain).connect(master);
        osc.start(now);
        osc.stop(now + 3.3);
      }
    };

    const resume = () => {
      if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    };
    resume();
    window.addEventListener("pointerdown", resume);
    chime();
    const timer = window.setInterval(chime, 1500);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pointerdown", resume);
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
      } catch {
        // Context already closing.
      }
      window.setTimeout(() => {
        if (ctx.state !== "closed") void ctx.close().catch(() => undefined);
      }, 350);
    };
  }, [enabled]);
}
