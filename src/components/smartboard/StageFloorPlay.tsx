import { useState } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { ToyButton } from "@/components/gg/ToyButton";
import { Cloud, HillsBackdrop, SunFace } from "@/components/gg/illustrations";
import { TIMER_SECONDS, formatTime } from "@/lib/gg-state";
import type { Lesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";

function TapCloud({ className, face }: { className: string; face?: boolean }) {
  const [burst, setBurst] = useState(0);
  return (
    <div className={cn("absolute left-0", className)}>
      <button
        type="button"
        aria-label="Cloud"
        onClick={() => setBurst((b) => b + 1)}
        className="relative block min-h-16 min-w-24 transition-transform active:scale-90"
      >
        <Cloud className="w-full" {...(face ? { face: true } : {})} />
        <SparkleBurst burstKey={burst} count={7} spread={60} />
      </button>
    </div>
  );
}

export function StageFloorPlay({ lesson, onFinish }: { lesson: Lesson; onFinish: () => void }) {
  const { state, update } = useGG();
  const left = state.timerSecondsLeft;
  const total = Math.max(TIMER_SECONDS, left);
  const progress = 1 - left / total;
  const done = left === 0;
  const running = state.isTimerRunning && !done;

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="Floor play timer">
      <HillsBackdrop />
      {/* gentle dim for a low-stimulation room */}
      <div aria-hidden className="absolute inset-0 bg-night/15" />

      {/* the sun travels across the sky as time passes */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[6%] top-[14%] h-[46%]">
        <div
          className="absolute size-[clamp(4.5rem,13vh,8rem)] -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-1000 ease-linear"
          style={{ left: `${progress * 100}%`, top: `${100 - Math.sin(Math.PI * progress) * 92}%` }}
        >
          <SunFace className="size-full" />
        </div>
      </div>

      <TapCloud className="top-[16%] w-36 animate-drift-slow sm:w-48" face />
      <TapCloud className="top-[32%] w-28 animate-drift [animation-delay:-20s] sm:w-36" />
      <TapCloud className="top-[9%] w-32 animate-drift-slow [animation-delay:-42s] sm:w-44" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-4 pt-20 pb-5 text-center">
        <div className="relative flex items-center justify-center">
          <span aria-hidden className="absolute size-[min(46vh,24rem)] animate-breathe rounded-full bg-pure/55 [animation-duration:8s]" />
          <span aria-hidden className="absolute size-[min(36vh,19rem)] animate-breathe rounded-full bg-pure/70 [animation-delay:-2s] [animation-duration:8s]" />
          <div className="relative flex flex-col items-center">
            <p className="font-display text-lg font-semibold sm:text-2xl">{done ? "Time's up, squad!" : "Floor Play"}</p>
            <p
              className="font-display text-[clamp(4rem,17vh,9rem)] leading-none font-semibold tabular-nums"
              role="timer"
              aria-label={`${formatTime(left)} left`}
              data-testid="floor-timer"
            >
              {formatTime(left)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <ToyButton
            tone="cream"
            size="lg"
            disabled={done}
            onClick={() => update((p) => ({ ...p, isTimerRunning: !p.isTimerRunning }))}
          >
            {running ? "⏸ Pause" : "▶ Play"}
          </ToyButton>
          <ToyButton
            tone="cream"
            size="lg"
            onClick={() => update((p) => ({ ...p, timerSecondsLeft: p.timerSecondsLeft + 60 }))}
          >
            +1 Min
          </ToyButton>
          <ToyButton tone="sprout" size="lg" className={cn(done && "animate-bob")} onClick={onFinish}>
            Finish Play →
          </ToyButton>
          <ToyButton
            tone={state.calmSoundEnabled ? "sky" : "cream"}
            size="lg"
            aria-pressed={state.calmSoundEnabled}
            onClick={() => update((p) => ({ ...p, calmSoundEnabled: !p.calmSoundEnabled }))}
          >
            🎵 Calm Tune {state.calmSoundEnabled ? "On" : "Off"}
          </ToyButton>
        </div>

        <p className="max-w-4xl rounded-[28px] bg-card/80 px-6 py-3 font-display text-2xl leading-snug font-semibold text-balance shadow-toy sm:text-4xl">
          {lesson.rhyme[0]}
          <br />
          {lesson.rhyme[1]}
        </p>
      </div>
    </section>
  );
}
