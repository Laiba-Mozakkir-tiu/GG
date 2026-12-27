import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { BalloonBreath } from "@/components/gg/BalloonBreath";
import { useGG } from "@/components/gg/GGProvider";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { SproutLogo } from "@/components/gg/SproutLogo";
import { ToyButton } from "@/components/gg/ToyButton";
import { useSignOut } from "@/components/gg/session";
import { CLASS_INFO, markQuestPlayed, markToughDay, parentUpdate, toggleQuestStep } from "@/lib/gg-state";
import { cn } from "@/lib/utils";

export function ParentDashboard() {
  const { state, update, ready } = useGG();
  const signOut = useSignOut();
  const [helperOpen, setHelperOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const { lesson, summary, privateNote } = parentUpdate(state);

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pb-8">
        <header className="sticky top-0 z-20 -mx-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b-2 border-border bg-background/95 px-4 py-3 backdrop-blur-sm">
          <SproutLogo className="size-10 shrink-0" />
          <div className="min-w-0">
            <h1 className="truncate text-xl leading-tight">Home Update</h1>
            <p className="truncate text-sm text-muted-foreground">
              {CLASS_INFO.student}'s Family • {CLASS_INFO.className}
            </p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="h-10 shrink-0 rounded-full border-2 border-input bg-card px-4 font-display text-sm font-semibold transition hover:bg-secondary active:scale-95"
          >
            Log Out
          </button>
        </header>

        {ready && (
          <main className="flex flex-1 flex-col gap-5 pt-5">
            {/* Card 1 */}
            <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card-toy p-5">
              <p className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">Today's Class Summary</p>
              <h2 className="mt-1 text-xl leading-tight">{lesson.title}</h2>
              <p className="mt-2 text-base leading-relaxed">{summary}</p>
              <p className="mt-3 text-sm text-muted-foreground">From {CLASS_INFO.teacher}</p>
            </motion.section>

            {/* Card 2 */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="card-dashed bg-cream-deep/50 p-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-soft px-3 py-1 text-xs font-extrabold">
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="4.500" y="10.500" width="15" height="10" rx="2.500" />
                  <path d="M8 10.500V7a4 4 0 018 0v3.500" />
                </svg>
                Private to your family
              </span>
              <h2 className="mt-2 text-xl leading-tight">A note about {CLASS_INFO.student}</h2>
              <p className="mt-2 text-base leading-relaxed" data-testid="private-note">
                {privateNote}
              </p>
            </motion.section>

            {/* Card 3 */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="card-dashed relative border-sprout-deep/60 bg-card p-5 pt-8"
            >
              <span className="absolute -top-4 right-4 rotate-3 rounded-full border-2 border-sunny-deep bg-sunny px-3 py-1 font-display text-sm font-semibold shadow-toy">
                5 mins • Screen-Free
              </span>
              <span className="absolute bottom-3 right-3 flex size-12 rotate-12 items-center justify-center rounded-xl border-2 border-dashed border-sprout-deep/60 bg-sprout-soft" aria-hidden>
                <SproutLogo className="size-8" />
              </span>

              <p className="text-xs font-extrabold tracking-wide text-muted-foreground uppercase">Weekend Family Quest</p>
              <h2 className="mt-1 text-2xl leading-tight">{lesson.quest.title}</h2>

              <ul className="mt-4 flex flex-col gap-2.5">
                {lesson.quest.steps.map((step, i) => {
                  const checked = state.completedSteps[i] ?? false;
                  return (
                    <li key={step}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => update((s) => toggleQuestStep(s, i as 0 | 1 | 2))}
                        className={cn(
                          "grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border-2 p-3 text-left transition-colors",
                          checked ? "border-sprout-deep bg-sprout-soft" : "border-input bg-cream hover:bg-secondary",
                        )}
                      >
                        <motion.span
                          key={String(checked)}
                          initial={{ scale: checked ? 0.4 : 1 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 10 }}
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-full border-2 font-display font-semibold",
                            checked ? "border-sprout-deep bg-sprout" : "border-input bg-card",
                          )}
                        >
                          {checked ? "✓" : i + 1}
                        </motion.span>
                        <span className={cn("min-w-0 text-base leading-snug", checked && "text-muted-foreground line-through")}>
                          {i + 1}. {step}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={() => setHelperOpen((o) => !o)}
                aria-expanded={helperOpen}
                className="mt-4 w-full rounded-2xl border-2 border-dashed border-sky-deep/60 bg-sky-soft px-4 py-3 text-left text-sm font-bold transition active:scale-[0.99]"
              >
                Need a quick calm moment? Try 10-Sec Shake &amp; Breathe {helperOpen ? "▴" : "▾"}
              </button>
              <AnimatePresence initial={false}>
                {helperOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-2xl bg-night p-4 text-center text-pure">
                      <p className="mb-2 text-sm">Shake out your hands together, then follow the balloon.</p>
                      <BalloonBreath breaths={1} size="sm" doneLabel="Nice. That's a reset." />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative mt-5 flex flex-col gap-3 pr-0">
                <ToyButton
                  tone="sprout"
                  size="lg"
                  className="w-full rounded-full"
                  aria-pressed={state.questStatus === "played"}
                  onClick={() => {
                    update(markQuestPlayed);
                    setBurst((b) => b + 1);
                  }}
                >
                  We Played It! 🌱
                </ToyButton>
                <ToyButton
                  tone="sky"
                  size="lg"
                  className="w-full rounded-full"
                  aria-pressed={state.questStatus === "tough-day"}
                  onClick={() => update(markToughDay)}
                >
                  Tough Day — Used the Reset 💙
                </ToyButton>
                <SparkleBurst burstKey={burst} spread={140} count={16} className="top-8" />
              </div>

              <AnimatePresence mode="wait">
                {state.questStatus !== "pending" && (
                  <motion.p
                    key={state.questStatus}
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    role="status"
                    className={cn(
                      "mt-4 mr-12 rounded-2xl p-3 text-base leading-snug font-bold",
                      state.questStatus === "played" ? "bg-sprout-soft" : "bg-sky-soft",
                    )}
                  >
                    {state.questStatus === "played"
                      ? "A glowing Family Leaf was added to Monday's Class Squad Board!"
                      : "That totally counts! Practicing calm on tough days is the real win."}
                  </motion.p>
                )}
              </AnimatePresence>
              <div className="h-8" aria-hidden />
            </motion.section>
          </main>
        )}

        <footer className="pt-8 text-center text-sm text-muted-foreground">
          No streaks • No guilt • Just small real-world wins.
        </footer>
      </div>
    </div>
  );
}
