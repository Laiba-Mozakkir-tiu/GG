import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { Mascot } from "@/components/gg/Mascot";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { ToyButton } from "@/components/gg/ToyButton";
import { approveAndSend, backToPlan, captureVoiceSummary, type ClassPulse } from "@/lib/gg-state";
import { getLesson } from "@/lib/lessons";
import { cn } from "@/lib/utils";

const PULSES: { id: ClassPulse; label: string; tone: string }[] = [
  { id: "smooth", label: "😊 Smooth", tone: "border-sprout-deep bg-sprout-soft" },
  { id: "one-reset", label: "⚡ Needed 1 Reset", tone: "border-sunny-deep bg-sunny-soft" },
  { id: "tough", label: "🌧️ Tough Today", tone: "border-sky-deep bg-sky-soft" },
];

const textareaClass =
  "w-full resize-y rounded-2xl border-2 border-input bg-cream p-3 text-base leading-relaxed font-semibold focus-visible:border-sprout-deep focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-sprout/40";

function StepTitle({ n, children }: { n: number; children: string }) {
  return (
    <h2 className="flex items-center gap-3 text-xl">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-charcoal font-display text-base text-pure">{n}</span>
      {children}
    </h2>
  );
}

function PrivateCard({ family, value, onSave }: { family: string; value: string; onSave: (v: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  return (
    <article className="card-dashed bg-cream p-4 sm:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <h3 className="flex min-w-0 items-center gap-2 text-lg">
          <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="4.500" y="10.500" width="15" height="10" rx="2.500" />
            <path d="M8 10.500V7a4 4 0 018 0v3.500" />
          </svg>
          <span className="truncate">{family}'s Family</span>
          <span className="shrink-0 rounded-full bg-lavender-soft px-2 py-0.5 text-xs font-bold">Private</span>
        </h3>
        {editing ? (
          <ToyButton
            tone="sprout"
            size="sm"
            aria-label={`Save note for ${family}'s family`}
            onClick={() => {
              onSave(draft.trim());
              setEditing(false);
            }}
          >
            Save
          </ToyButton>
        ) : (
          <ToyButton
            tone="cream"
            size="sm"
            aria-label={`Edit note for ${family}'s family`}
            onClick={() => {
              setDraft(value);
              setEditing(true);
            }}
          >
            ✏️ Edit
          </ToyButton>
        )}
      </div>
      {editing ? (
        <textarea
          autoFocus
          rows={4}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className={cn(textareaClass, "mt-3 bg-card")}
          aria-label={`Private note for ${family}'s family`}
        />
      ) : (
        <p className="mt-3 text-base leading-relaxed">{value}</p>
      )}
    </article>
  );
}

export function WrapUp() {
  const { state, update } = useGG();
  const lesson = getLesson(state.selectedLessonId);
  const [phase, setPhase] = useState<"idle" | "listening" | "typing" | "done">(state.voiceCaptured ? "done" : "idle");
  const [typed, setTyped] = useState(state.voiceCaptured ? lesson.transcript : "");

  useEffect(() => {
    if (phase === "listening") {
      const t = window.setTimeout(() => setPhase("typing"), 2500);
      return () => window.clearTimeout(t);
    }
    if (phase === "typing") {
      let i = 0;
      const full = lesson.transcript;
      const t = window.setInterval(() => {
        i = Math.min(full.length, i + 2);
        setTyped(full.slice(0, i));
        if (i >= full.length) {
          window.clearInterval(t);
          setPhase("done");
          update(captureVoiceSummary);
        }
      }, 28);
      return () => window.clearInterval(t);
    }
    return undefined;
  }, [phase, lesson.transcript, update]);

  if (state.parentUpdateSent) {
    return (
      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 16 }}
        className="card-toy relative flex flex-col items-center gap-4 p-8 text-center"
      >
        <div className="relative">
          <Mascot mood="cheering" className="w-36" />
          <SparkleBurst burstKey={1} spread={150} count={16} />
        </div>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 10, delay: 0.2 }}
          className="flex size-16 items-center justify-center rounded-full border-[3px] border-sprout-deep bg-sprout"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="var(--charcoal)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.500l4.500 4.500L19 7.500" />
          </svg>
        </motion.span>
        <h1 className="text-3xl">Sent to parents</h1>
        <p className="max-w-md text-base">
          The class summary and Weekend Family Quest went to every family. Private notes went only to the families they belong to.
        </p>
        <ToyButton tone="sprout" size="lg" onClick={() => update(backToPlan)}>
          Back to Pre-Class Plan
        </ToyButton>
      </motion.section>
    );
  }

  const canSend = state.voiceCaptured && state.draftSummary.trim().length > 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-bold tracking-wide text-muted-foreground uppercase">Post-Class Wrap-Up</p>
        <h1 className="text-2xl leading-tight sm:text-3xl">Nice work today. Three quick steps and you're done.</h1>
      </div>

      {/* Step 1 */}
      <section className="card-toy flex flex-col gap-4 p-5 sm:p-6">
        <StepTitle n={1}>How did class go?</StepTitle>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Class pulse">
          {PULSES.map((p) => {
            const active = state.classPulse === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => update((s) => ({ ...s, classPulse: p.id }))}
                className={cn(
                  "min-h-14 rounded-full border-2 border-b-4 px-4 font-display text-lg font-semibold transition-transform active:translate-y-0.5",
                  active ? p.tone : "border-input bg-card hover:-translate-y-0.5",
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <AnimatePresence>
          {state.classPulse && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden text-sm font-bold text-sprout-deep"
              role="status"
            >
              Saved — GG will adapt next week's lesson.
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      {/* Step 2 */}
      <section className="card-toy flex flex-col items-center gap-4 p-5 text-center sm:p-6">
        <div className="self-start">
          <StepTitle n={2}>Speak your class summary</StepTitle>
        </div>
        <button
          type="button"
          disabled={phase === "listening" || phase === "typing"}
          onClick={() => {
            setTyped("");
            setPhase("listening");
          }}
          className={cn(
            "flex min-h-20 w-full max-w-md items-center justify-center gap-3 rounded-[28px] border-2 border-b-[6px] px-6 font-display text-xl font-semibold transition-transform active:translate-y-1 active:border-b-2",
            phase === "listening" ? "animate-glow border-coral-deep bg-coral" : "border-lavender-deep bg-lavender",
          )}
        >
          {phase === "idle" && "🎙️ Tap to Speak Class Summary"}
          {phase === "listening" && "🎙️ Listening…"}
          {phase === "typing" && "Writing it down…"}
          {phase === "done" && "🎙️ Speak Again"}
        </button>

        {phase === "listening" && (
          <div className="flex h-12 items-center gap-1.5" role="img" aria-label="Listening">
            {Array.from({ length: 18 }, (_, i) => (
              <span
                key={i}
                className="h-full w-2 origin-center animate-bar rounded-full bg-lavender-deep"
                style={{ animationDelay: `${(i * 0.09) % 0.7}s`, animationDuration: `${0.55 + (i % 4) * 0.12}s` }}
              />
            ))}
          </div>
        )}

        {typed && (
          <p className="w-full rounded-2xl bg-secondary p-4 text-left text-base leading-relaxed" data-testid="transcript">
            “{typed}
            {phase === "typing" ? <span className="animate-pulse">▍</span> : "”"}
          </p>
        )}
      </section>

      {/* Step 3 */}
      <AnimatePresence>
        {state.voiceCaptured && (
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="flex flex-col gap-4"
          >
            <StepTitle n={3}>Check the drafts for parents</StepTitle>

            <article className="card-toy p-4 sm:p-5">
              <h3 className="text-lg">All Parents: Class Summary + Weekend Quest</h3>
              <textarea
                rows={4}
                value={state.draftSummary}
                onChange={(e) => update((s) => ({ ...s, draftSummary: e.target.value }))}
                className={cn(textareaClass, "mt-3")}
                aria-label="Class summary for all parents"
              />
              <div className="mt-3 rounded-2xl border-2 border-dashed border-sprout-deep/50 bg-sprout-soft p-3">
                <p className="font-display font-semibold">Weekend Family Quest: {lesson.quest.title}</p>
                <ol className="mt-1 list-inside list-decimal text-sm leading-relaxed">
                  {lesson.quest.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </article>

            <PrivateCard
              family="Aarav"
              value={state.privateNotes.aarav}
              onSave={(v) => update((s) => ({ ...s, privateNotes: { ...s.privateNotes, aarav: v } }))}
            />
            <PrivateCard
              family="Anaya"
              value={state.privateNotes.anaya}
              onSave={(v) => update((s) => ({ ...s, privateNotes: { ...s.privateNotes, anaya: v } }))}
            />
          </motion.section>
        )}
      </AnimatePresence>

      <ToyButton tone="sprout" size="xl" className="w-full" disabled={!canSend} onClick={() => update(approveAndSend)}>
        Approve &amp; Send to Parents ✓
      </ToyButton>
      {!canSend && (
        <p className="-mt-3 text-center text-sm text-muted-foreground">Speak your summary first, then check the drafts.</p>
      )}
    </div>
  );
}
