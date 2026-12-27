import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const COLORS = ["var(--sunny)", "var(--coral)", "var(--sky)", "var(--lavender)", "var(--sprout)"];

export function StarShape({ size = 18, color = "var(--sunny)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.8 6.9L12 16.2 5.9 20l1.8-6.9L2.4 8.6l7-.5z"
        fill={color}
        stroke="var(--pure)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A soft burst of sparkles. Re-plays each time `burstKey` changes; nothing shows at 0. */
export function SparkleBurst({
  burstKey,
  count = 10,
  spread = 90,
  className,
}: {
  burstKey: number;
  count?: number;
  spread?: number;
  className?: string;
}) {
  if (burstKey === 0) return null;
  return (
    <span aria-hidden className={cn("pointer-events-none absolute top-1/2 left-1/2 z-30 size-0", className)}>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + (burstKey % 7) * 0.3;
        const dist = spread * (0.65 + ((i * 37) % 10) / 22);
        return (
          <motion.span
            key={`${burstKey}-${i}`}
            className="absolute -top-2 -left-2"
            initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              scale: [0, 1.25, 0.7],
              opacity: [1, 1, 0],
              rotate: 140,
            }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            {i % 3 === 0 ? (
              <span className="block size-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            ) : (
              <StarShape size={14 + (i % 3) * 5} color={COLORS[i % COLORS.length] ?? "var(--sunny)"} />
            )}
          </motion.span>
        );
      })}
    </span>
  );
}
