import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Mascot, type MascotMood } from "@/components/gg/Mascot";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { SpeechBubble } from "@/components/gg/SpeechBubble";
import { ToyButton } from "@/components/gg/ToyButton";
import { ChoiceGlyph, ClassroomBackdrop, LessonScene } from "@/components/gg/illustrations";
import { MOVE_PROMPT, type Lesson, type Outcome } from "@/lib/lessons";
import { cn } from "@/lib/utils";

const TONES: Record<string, string> = {
  coral: "border-coral-deep bg-coral",
  sky: "border-sky-deep bg-sky",
  sprout: "border-sprout-deep bg-sprout",
  sunny: "border-sunny-deep bg-sunny",
  lavender: "border-lavender-deep bg-lavender",
};

const MOOD_FOR: Record<Outcome, MascotMood> = { oops: "oops", calm: "calm", cheer: "cheering" };

export function StageMove({ lesson, onFloorPlay }: { lesson: Lesson; onFloorPlay: () => void }) {
  const [choiceId, setChoiceId] = useState<string | null>(null);
  const choice = lesson.choices.find((c) => c.id === choiceId) ?? null;

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="Pick GG's move">
      <ClassroomBackdrop />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-3 px-4 pt-20 pb-5 sm:px-10">
        <div className="grid min-h-0 flex-1 items-center gap-4 md:grid-cols-2">
          <div className="relative flex items-end justify-center gap-3 sm:gap-6">
            <div className="relative shrink-0">
              <Mascot mood={choice ? MOOD_FOR[choice.outcome] : "curious"} className="w-[min(30vw,30vh,16rem)]" />
              <SparkleBurst burstKey={choice?.outcome === "cheer" ? 1 : 0} spread={150} count={14} />
            </div>
            <SpeechBubble key={choice?.id ?? "prompt"} tail="left" className="mb-[8vh] max-w-sm text-xl sm:text-2xl lg:text-3xl">
              {choice ? choice.reply : MOVE_PROMPT}
            </SpeechBubble>
          </div>
          <LessonScene scene={lesson.scene} mode={choice ? choice.outcome : "idle"} className="mx-auto h-[min(38vh,22rem)] w-full max-w-xl" />
        </div>

        <div className="mx-auto flex min-h-36 w-full max-w-5xl items-center justify-center sm:min-h-44">
          <AnimatePresence mode="wait">
            {choice ? (
              <motion.div
                key="outcome"
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.5 }}
              >
                {choice.outcome === "oops" ? (
                  <ToyButton tone="sunny" size="xl" className="animate-bob" onClick={() => setChoiceId(null)}>
                    ↺ Rewind &amp; Try Again
                  </ToyButton>
                ) : (
                  <ToyButton tone="sprout" size="xl" onClick={onFloorPlay}>
                    Start Floor Play →
                  </ToyButton>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="choices"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="grid w-full grid-cols-3 gap-3 sm:gap-6"
              >
                {lesson.choices.map((c, i) => (
                  <motion.button
                    key={c.id}
                    type="button"
                    initial={{ opacity: 0, y: 30, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.08 }}
                    whileHover={{ y: -6, rotate: 0 }}
                    onClick={() => setChoiceId(c.id)}
                    className={cn(
                      "flex min-h-32 flex-col items-center justify-center gap-2 rounded-[28px] border-[3px] border-b-8 p-3 text-center font-display text-lg leading-tight font-semibold shadow-toy-lg active:translate-y-1 active:border-b-[3px] sm:min-h-40 sm:text-3xl",
                      TONES[c.tone],
                    )}
                  >
                    <span className="flex size-16 items-center justify-center rounded-3xl border-[3px] border-charcoal/15 bg-card/55 sm:size-24">
                      <ChoiceGlyph icon={c.icon} className="size-12 sm:size-20" />
                    </span>
                    {c.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
