import { useEffect, useState } from "react";
import { Mascot } from "@/components/gg/Mascot";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { SpeechBubble } from "@/components/gg/SpeechBubble";
import { ClassroomBackdrop, EmotionIcon, LessonScene } from "@/components/gg/illustrations";
import { MOODS, MOOD_REPLY, type Lesson, type MoodId } from "@/lib/lessons";
import { cn } from "@/lib/utils";

const TONES = {
  coral: "border-coral-deep bg-coral",
  sky: "border-sky-deep bg-sky",
  sunny: "border-sunny-deep bg-sunny",
} as const;

export function StageMood({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const [vote, setVote] = useState<MoodId | null>(null);

  useEffect(() => {
    if (!vote) return;
    const t = window.setTimeout(onDone, 2600);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vote]);

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-y-auto" aria-label="Story and mood check-in">
      <ClassroomBackdrop />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col gap-3 px-4 pt-20 pb-5 sm:px-10">
        <div className="grid min-h-0 flex-1 items-center gap-4 md:grid-cols-2">
          <div className="flex items-end justify-center gap-3 sm:gap-6">
            <Mascot mood={vote ? "curious" : "frustrated"} className="w-[min(30vw,30vh,16rem)] shrink-0" />
            <SpeechBubble key={vote ? "reply" : "story"} tail="left" className="mb-[8vh] max-w-sm text-xl sm:text-2xl lg:text-3xl">
              {vote ? MOOD_REPLY : lesson.story}
            </SpeechBubble>
          </div>
          <LessonScene scene={lesson.scene} mode="idle" className="mx-auto h-[min(38vh,22rem)] w-full max-w-xl" />
        </div>

        <div className="mx-auto grid w-full max-w-5xl grid-cols-3 gap-3 sm:gap-6">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              disabled={vote !== null}
              onClick={() => setVote(m.id)}
              className={cn(
                "relative flex min-h-28 flex-col items-center justify-center gap-1 rounded-[28px] border-[3px] border-b-8 p-3 font-display text-xl font-semibold shadow-toy-lg transition-transform hover:-translate-y-1 active:translate-y-1 active:border-b-[3px] sm:min-h-36 sm:text-3xl",
                TONES[m.tone],
                vote && vote !== m.id && "opacity-50",
              )}
            >
              <EmotionIcon id={m.id} className="size-16 sm:size-24" />
              {m.label}
              <SparkleBurst burstKey={vote === m.id ? 1 : 0} spread={120} count={12} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
