import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ToyButton } from "./ToyButton";

type Phase = "in" | "hold" | "out";
const PHASES: Record<Phase, { label: string; ms: number; scale: number; next: Phase | null }> = {
  in: { label: "Breathe In…", ms: 4000, scale: 1.32, next: "hold" },
  hold: { label: "Hold…", ms: 2000, scale: 1.32, next: "out" },
  out: { label: "Blow Out Slowly…", ms: 4000, scale: 0.92, next: null },
};

/**
 * A guided Balloon Breath: in for 4s, hold for 2s, out for 4s.
 * Stars light up as each breath completes.
 */
export function BalloonBreath({
  breaths = 3,
  size = "lg",
  children,
  doneLabel = "All calm. Nice breathing!",
  onComplete,
}: {
  breaths?: number;
  size?: "lg" | "sm";
  children?: ReactNode;
  doneLabel?: string;
  onComplete?: () => void;
}) {
  const [done, setDone] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");
  const finished = done >= breaths;

  useEffect(() => {
    if (finished) return;
    const current = PHASES[phase];
    const t = window.setTimeout(() => {
      if (current.next) setPhase(current.next);
      else {
        setDone((d) => d + 1);
        setPhase("in");
      }
    }, current.ms);
    return () => window.clearTimeout(t);
  }, [phase, finished, done]);

  useEffect(() => {
    if (finished) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const current = PHASES[phase];
  const nextBreath = () => {
    setDone((d) => Math.min(breaths, d + 1));
    setPhase("in");
  };
  const restart = () => {
    setDone(0);
    setPhase("in");
  };
  const lg = size === "lg";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={cn("relative flex items-center justify-center", lg ? "size-[min(46vh,22rem)]" : "size-40")}>
        <motion.div
          aria-hidden
          className="absolute inset-[12%] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, var(--pure) 0%, var(--sky-soft) 35%, color-mix(in oklab, var(--sky) 70%, transparent) 100%)",
            boxShadow: "0 0 60px 18px color-mix(in oklab, var(--sky) 55%, transparent)",
          }}
          animate={{ scale: finished ? 1 : current.scale }}
          transition={{ duration: finished ? 0.6 : current.ms / 1000, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute inset-[4%] rounded-full border-4 border-dashed border-transparent"
          style={{ borderColor: "color-mix(in oklab, var(--pure) 65%, transparent)" }}
          animate={{ scale: finished ? 1 : current.scale, rotate: 40 }}
          transition={{ duration: finished ? 0.6 : current.ms / 1000, ease: "easeInOut" }}
        />
        <div className="relative z-10">{children}</div>
      </div>

      <p
        className={cn("font-display font-semibold", lg ? "text-3xl sm:text-4xl" : "text-lg")}
        aria-live="polite"
        data-testid="breath-label"
      >
        {finished ? doneLabel : current.label}
      </p>

      <div className="flex items-center gap-3" role="img" aria-label={`${done} of ${breaths} breaths done`}>
        {Array.from({ length: breaths }, (_, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            className={cn(lg ? "size-12" : "size-7", !(i < done) && "animate-float")}
            style={{ animationDelay: `${i * 0.4}s` }}
            animate={i < done ? { scale: [1, 1.5, 1], rotate: [0, 20, 0] } : { scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <path
              d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.8 6.9L12 16.2 5.9 20l1.8-6.9L2.4 8.6l7-.5z"
              fill={i < done ? "var(--sunny)" : "color-mix(in oklab, var(--pure) 30%, transparent)"}
              stroke={i < done ? "var(--sunny-deep)" : "color-mix(in oklab, var(--pure) 80%, transparent)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </motion.svg>
        ))}
      </div>

      {finished ? (
        <ToyButton tone="cream" size={lg ? "md" : "sm"} onClick={restart}>
          ↺ Breathe again
        </ToyButton>
      ) : (
        <ToyButton tone="cream" size={lg ? "md" : "sm"} onClick={nextBreath}>
          {breaths > 1 ? "Next Breath →" : "Skip →"}
        </ToyButton>
      )}
    </div>
  );
}
