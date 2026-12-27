import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SpeechBubble({
  children,
  tail = "left",
  className,
}: {
  children: ReactNode;
  tail?: "left" | "bottom" | "none";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 20 }}
      className={cn(
        "relative rounded-[28px] border-[3px] border-charcoal bg-card px-6 py-4 font-display font-semibold text-charcoal shadow-toy-lg",
        className,
      )}
      role="status"
    >
      {children}
      {tail !== "none" && (
        <span
          aria-hidden
          className={cn(
            "absolute size-6 rotate-45 border-charcoal bg-card",
            tail === "left" && "top-1/2 -left-[14px] -translate-y-1/2 border-b-[3px] border-l-[3px]",
            tail === "bottom" && "-bottom-[14px] left-1/2 -translate-x-1/2 border-r-[3px] border-b-[3px]",
          )}
        />
      )}
    </motion.div>
  );
}
