import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { useSignOut } from "@/components/gg/session";
import { useCalmTune } from "@/components/gg/useCalmTune";
import { Cloud } from "@/components/gg/illustrations";
import { STAGES, goToStage, tickTimer, type Stage } from "@/lib/gg-state";
import { getLesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";
import { CalmResetOverlay } from "./CalmResetOverlay";
import { StageFloorPlay } from "./StageFloorPlay";
import { StageMood } from "./StageMood";
import { StageMove } from "./StageMove";
import { StageSquadBoard } from "./StageSquadBoard";

export function Smartboard() {
  const { state, update, ready } = useGG();
  const signOut = useSignOut();
  const lesson = getLesson(state.selectedLessonId);
  const stage = state.smartboardStage;

  // The board owns the floor-play clock.
  useEffect(() => {
    const t = window.setInterval(() => update(tickTimer), 1000);
    return () => window.clearInterval(t);
  }, [update]);

  useCalmTune(ready && state.calmSoundEnabled && stage === 3 && !state.isCalmResetActive);

  const go = (s: Stage) => update((prev) => goToStage(prev, s));

  return (
    <main className="fixed inset-0 flex flex-col overflow-hidden bg-background text-charcoal">
      {/* top bar */}
      <header className="absolute inset-x-0 top-0 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 p-3 sm:p-4">
        <span className="hidden w-40 lg:block" />
        <nav aria-label="Lesson steps" className="col-span-2 flex items-center justify-start gap-1 lg:col-span-1 lg:justify-center">
          {STAGES.map((s, i) => {
            const active = s.id === stage;
            const done = s.id < stage;
            return (
              <div key={s.id} className="flex items-center gap-1">
                {i > 0 && <span aria-hidden className={cn("h-0 w-4 border-t-4 border-dotted sm:w-8", done || active ? "border-sprout-deep" : "border-charcoal/25")} />}
                <button
                  type="button"
                  onClick={() => go(s.id)}
                  aria-label={`Step ${s.id}: ${s.label}`}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "flex h-12 min-w-12 items-center justify-center gap-2 rounded-full border-[3px] border-b-[5px] px-3 font-display text-base font-semibold transition-transform active:translate-y-0.5",
                    active
                      ? "border-sprout-deep bg-sprout"
                      : done
                        ? "border-sprout-deep/50 bg-sprout-soft"
                        : "border-charcoal/20 bg-card/90",
                  )}
                >
                  <span>{s.id}</span>
                  {active && <span className="hidden pr-1 sm:inline">{s.label}</span>}
                </button>
              </div>
            );
          })}
        </nav>
        <div className="col-start-3 row-start-1 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => update((p) => ({ ...p, isCalmResetActive: true }))}
            aria-label="Quick Calm Reset"
            title="Quick Calm Reset"
            className="flex size-12 items-center justify-center rounded-full border-2 border-sky/60 bg-card/85 opacity-80 transition hover:opacity-100 active:scale-95"
          >
            <Cloud className="w-8" face />
          </button>
          <button
            type="button"
            onClick={signOut}
            className="h-12 rounded-full border-2 border-charcoal/20 bg-card/85 px-4 font-display text-sm font-semibold opacity-80 transition hover:opacity-100 active:scale-95"
          >
            Exit Class
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${lesson.id}-${stage}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 240, damping: 26 }}
          className="relative flex min-h-0 flex-1 flex-col"
        >
          {stage === 1 && <StageMood lesson={lesson} onDone={() => go(2)} />}
          {stage === 2 && <StageMove lesson={lesson} onFloorPlay={() => go(3)} />}
          {stage === 3 && <StageFloorPlay lesson={lesson} onFinish={() => go(4)} />}
          {stage === 4 && <StageSquadBoard />}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>{state.isCalmResetActive && <CalmResetOverlay />}</AnimatePresence>
    </main>
  );
}
