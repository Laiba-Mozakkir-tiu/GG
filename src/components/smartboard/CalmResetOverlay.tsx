import { motion } from "motion/react";
import { BalloonBreath } from "@/components/gg/BalloonBreath";
import { useGG } from "@/components/gg/GGProvider";
import { Mascot } from "@/components/gg/Mascot";
import { SpeechBubble } from "@/components/gg/SpeechBubble";
import { ToyButton } from "@/components/gg/ToyButton";

/** Full-screen Quick Calm Reset: three guided Balloon Breaths. The floor-play clock waits. */
export function CalmResetOverlay() {
  const { update } = useGG();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 overflow-y-auto bg-night/92 p-4 text-pure backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Calm Reset"
    >
      <SpeechBubble tail="bottom" className="max-w-2xl text-center text-lg sm:text-2xl">
        Whoa, big anger entered the chat! Freeze — let's do 3 Balloon Breaths.
      </SpeechBubble>

      <BalloonBreath breaths={3} size="lg">
        <Mascot mood="calm" className="w-[min(22vh,10rem)]" />
      </BalloonBreath>

      <ToyButton tone="sprout" size="lg" onClick={() => update((p) => ({ ...p, isCalmResetActive: false }))}>
        All Calm — Resume Class ✓
      </ToyButton>
    </motion.div>
  );
}
