import { motion } from "motion/react";
import { useState } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { ToyButton } from "@/components/gg/ToyButton";
import { LessonScene } from "@/components/gg/illustrations";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CLASS_INFO, startLesson } from "@/lib/gg-state";
import { LESSONS, getLesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";

export function PrePlan() {
  const { state, update } = useGG();
  const [pickerOpen, setPickerOpen] = useState(false);
  const lesson = getLesson(state.selectedLessonId);
  const pickedByGG = state.autoPick.lessonId === lesson.id;
  const reason = pickedByGG ? state.autoPick.reason : lesson.reason;

  const choose = (id: string) => {
    update((p) => ({ ...p, selectedLessonId: id }));
    window.setTimeout(() => setPickerOpen(false), 450);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-sm font-bold tracking-wide text-muted-foreground uppercase">Pre-Class Plan</p>
        <h1 className="text-3xl">Good morning, {CLASS_INFO.teacher}</h1>
      </div>

      <section className="card-dashed relative border-lavender bg-lavender-soft p-6 pt-9 sm:p-8 sm:pt-10">
        <span className="absolute -top-4 left-5 -rotate-3 rounded-full border-2 border-lavender-deep bg-lavender px-4 py-1.5 font-display text-sm font-semibold shadow-toy">
          {pickedByGG ? "✨ Picked by GG for Today" : "✏️ Your Pick for Today"}
        </span>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem] sm:items-center">
          <div className="min-w-0">
            <p className="text-sm font-bold text-muted-foreground">Class will do:</p>
            <h2 className="text-2xl leading-tight sm:text-3xl">“{lesson.title}”</h2>
            <p className="mt-2 text-base">{reason}</p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-sprout-deep/40 bg-card px-3 py-1.5 text-sm font-bold">
              <span aria-hidden className="size-2.5 rounded-full bg-sprout" />
              Zero prep • {lesson.props}
            </span>
          </div>
          <LessonScene scene={lesson.scene} mode="cheer" className="mx-auto hidden h-36 w-full sm:block" />
        </div>
      </section>

      <ToyButton tone="sprout" size="xl" className="w-full" onClick={() => update(startLesson)}>
        ▶ Start Lesson on Smartboard
      </ToyButton>

      <ToyButton tone="cream" size="md" className="w-full" onClick={() => setPickerOpen(true)}>
        Want to teach something else? Click here to switch lesson →
      </ToyButton>

      <p className="text-center text-sm text-muted-foreground">
        Open GG on the classroom screen and join with code <strong className="text-foreground">{CLASS_INFO.classCode}</strong>.
      </p>

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="max-h-[90dvh] max-w-3xl overflow-y-auto rounded-[28px] border-2 bg-background p-5 sm:p-7">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Pick today's lesson</DialogTitle>
            <DialogDescription>Each one runs in 15 minutes with things already in your room.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((l) => {
              const active = l.id === state.selectedLessonId;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => choose(l.id)}
                  aria-pressed={active}
                  className={cn(
                    "relative flex flex-col items-start gap-1 rounded-3xl border-2 border-b-4 bg-card p-3 text-left transition-transform active:translate-y-0.5",
                    active ? "border-sprout-deep bg-sprout-soft" : "border-input hover:-translate-y-0.5",
                  )}
                >
                  {active && (
                    <motion.span
                      initial={{ scale: 0, rotate: -40 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 420, damping: 12 }}
                      className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full border-2 border-sprout-deep bg-sprout"
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="var(--charcoal)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.500l4.500 4.500L19 7.500" />
                      </svg>
                    </motion.span>
                  )}
                  <LessonScene scene={l.scene} mode="idle" className="pointer-events-none h-24 w-full" />
                  <span className="font-display text-base leading-tight font-semibold">{l.title}</span>
                  <span className="text-xs text-muted-foreground">{l.props}</span>
                  {state.autoPick.lessonId === l.id && (
                    <span className="rounded-full bg-lavender-soft px-2 py-0.5 text-xs font-bold">✨ GG's pick</span>
                  )}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
