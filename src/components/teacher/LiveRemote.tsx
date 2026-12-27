import { useState } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { ToyButton } from "@/components/gg/ToyButton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { STAGES, clampStage, finishLesson, formatTime, goToStage } from "@/lib/gg-state";
import { getLesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";

export function LiveRemote() {
  const { state, update } = useGG();
  const [scriptOpen, setScriptOpen] = useState(false);
  const lesson = getLesson(state.selectedLessonId);
  const stage = state.smartboardStage;
  const current = STAGES.find((s) => s.id === stage) ?? STAGES[0];
  const calm = state.isCalmResetActive;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-muted-foreground uppercase">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-sprout opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-sprout-deep" />
          </span>
          Live Class Remote
        </p>
        <h1 className="text-2xl leading-tight sm:text-3xl">{lesson.title}</h1>
      </div>

      {/* stepping-stone trail */}
      <nav aria-label="Lesson steps" className="card-toy p-4 sm:p-5">
        <ol className="grid grid-cols-4">
          {STAGES.map((s, i) => {
            const active = s.id === stage;
            const done = s.id < stage;
            return (
              <li key={s.id} className="relative flex flex-col items-center gap-1.5">
                {i > 0 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-6 right-1/2 h-0 w-full -translate-y-1/2 border-t-4 border-dotted",
                      done || active ? "border-sprout-deep" : "border-input",
                    )}
                  />
                )}
                <button
                  type="button"
                  onClick={() => update((p) => goToStage(p, s.id))}
                  aria-label={`Go to step ${s.id}: ${s.label}`}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "relative z-10 flex size-12 items-center justify-center rounded-full border-[3px] border-b-[5px] font-display text-lg font-semibold transition-transform active:translate-y-0.5",
                    active
                      ? "scale-110 border-sprout-deep bg-sprout"
                      : done
                        ? "border-sprout-deep/60 bg-sprout-soft"
                        : "border-input bg-card",
                  )}
                >
                  {done ? "✓" : s.id}
                </button>
                <span className={cn("text-center text-xs sm:text-sm", active ? "font-extrabold" : "text-muted-foreground")}>
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>
        <p
          className="mx-auto mt-4 flex w-fit max-w-full items-center gap-2 rounded-full bg-sky-soft px-4 py-2 text-sm font-bold"
          aria-live="polite"
          data-testid="live-preview"
        >
          <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7-10-7-10-7z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span className="min-w-0 truncate">
            Kids see: {calm ? "Quick Calm Reset — 3 Balloon Breaths" : current.preview}
            {stage === 3 && !calm && ` • ${formatTime(state.timerSecondsLeft)} left`}
          </span>
        </p>
      </nav>

      <div className="grid gap-4 sm:grid-cols-2">
        <ToyButton
          tone="sprout"
          size="xl"
          className="w-full"
          disabled={stage === 4}
          onClick={() => update((p) => goToStage(p, clampStage(p.smartboardStage + 1)))}
        >
          Next Step →
        </ToyButton>
        <ToyButton
          tone="sunny"
          size="xl"
          className={cn("w-full", calm && "animate-glow")}
          aria-pressed={calm}
          onClick={() => update((p) => ({ ...p, isCalmResetActive: !p.isCalmResetActive }))}
        >
          {calm ? "▶ Resume Class" : "⏸ Quick Calm Reset"}
        </ToyButton>
      </div>
      {stage === 4 && (
        <p className="-mt-2 text-center text-sm text-muted-foreground">
          That's the last step. Finish class below when the squad is done with stickers.
        </p>
      )}

      <div className="mt-2 flex flex-col gap-3 border-t-2 border-dashed border-input pt-5 sm:flex-row">
        <ToyButton tone="cream" size="md" className="w-full" onClick={() => setScriptOpen(true)}>
          Smartboard / Wi-Fi down? View Zero-Tech Script
        </ToyButton>
        <ToyButton tone="lavender" size="md" className="w-full" onClick={() => update(finishLesson)}>
          Finish Class &amp; Wrap Up ✓
        </ToyButton>
      </div>

      <Dialog open={scriptOpen} onOpenChange={setScriptOpen}>
        <DialogContent className="max-h-[90dvh] max-w-lg overflow-y-auto rounded-[28px] border-2 bg-card p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Zero-Tech Script</DialogTitle>
            <DialogDescription>
              {lesson.title} • Needs: {lesson.props}
            </DialogDescription>
          </DialogHeader>
          <ol className="flex flex-col gap-3">
            {lesson.backup.map((line, i) => (
              <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border-2 border-dashed border-input p-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-sunny font-display font-semibold">{i + 1}</span>
                <span className="text-base leading-snug">{line}</span>
              </li>
            ))}
          </ol>
          <p className="rounded-2xl bg-sprout-soft p-3 text-center font-display text-lg font-semibold">
            {lesson.rhyme[0]} {lesson.rhyme[1]}
          </p>
          <ToyButton tone="cream" size="sm" className="print:hidden" onClick={() => window.print()}>
            Print this card
          </ToyButton>
        </DialogContent>
      </Dialog>
    </div>
  );
}
