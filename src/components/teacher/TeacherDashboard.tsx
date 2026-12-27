import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { Wordmark } from "@/components/gg/SproutLogo";
import { useSignOut } from "@/components/gg/session";
import { CLASS_INFO } from "@/lib/gg-state";
import { LiveRemote } from "./LiveRemote";
import { PrePlan } from "./PrePlan";
import { WrapUp } from "./WrapUp";

function CodePill() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CLASS_INFO.classCode);
    } catch {
      // Clipboard blocked: the code is still visible to read out.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      onClick={copy}
      title="Copy class code"
      className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-dashed border-lavender-deep bg-lavender-soft px-4 font-display text-sm font-semibold transition active:scale-95"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : `Code: ${CLASS_INFO.classCode}`}</span>
      {!copied && (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="9" y="9" width="11" height="11" rx="2.5" />
          <path d="M5 15V6.500A2.500 2.500 0 017.500 4H15" />
        </svg>
      )}
    </button>
  );
}

export function TeacherDashboard() {
  const { state, ready } = useGG();
  const signOut = useSignOut();

  return (
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-20 border-b-2 border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3">
          <div className="min-w-0">
            <Wordmark compact />
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{CLASS_INFO.className} • Value Ed (15 mins)</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            <CodePill />
            <button
              type="button"
              onClick={signOut}
              className="h-10 rounded-full border-2 border-input bg-card px-4 font-display text-sm font-semibold transition hover:bg-secondary active:scale-95"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        {ready && (
          <AnimatePresence mode="wait">
            <motion.div
              key={state.lessonStatus}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              {state.lessonStatus === "idle" && <PrePlan />}
              {state.lessonStatus === "live" && <LiveRemote />}
              {state.lessonStatus === "finished" && <WrapUp />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
