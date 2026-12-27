import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type MascotMood = "frustrated" | "curious" | "oops" | "calm" | "cheering";

const CHEERS = [
  "You got this, squad!",
  "High-five!",
  "Deep breath = superpower!",
  "Good game!",
  "Teamwork looks good on you!",
  "Nice one!",
];

const box = { transformBox: "fill-box", transformOrigin: "center" } as const;
const INK = "var(--charcoal)";

function Eyes({ mood }: { mood: MascotMood }) {
  if (mood === "calm") {
    return (
      <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M62 122q11 10 22 0" />
        <path d="M116 122q11 10 22 0" />
      </g>
    );
  }
  if (mood === "cheering") {
    return (
      <g fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round">
        <path d="M61 126q12 -16 24 0" />
        <path d="M115 126q12 -16 24 0" />
      </g>
    );
  }
  const r = mood === "curious" ? 12 : mood === "oops" ? 10 : 9;
  return (
    <g>
      <g className="animate-blink" style={box}>
        <circle cx="73" cy="122" r={r} fill={INK} />
        <circle cx="127" cy="122" r={r} fill={INK} />
        <circle cx={73 + r * 0.35} cy={122 - r * 0.38} r={r * 0.34} fill="var(--pure)" />
        <circle cx={127 + r * 0.35} cy={122 - r * 0.38} r={r * 0.34} fill="var(--pure)" />
        {mood === "curious" && (
          <>
            <circle cx="68" cy="127" r="2.4" fill="var(--pure)" />
            <circle cx="122" cy="127" r="2.4" fill="var(--pure)" />
          </>
        )}
      </g>
      {mood === "frustrated" && (
        <g stroke={INK} strokeWidth="5.5" strokeLinecap="round">
          <path d="M57 101l28 9" />
          <path d="M143 101l-28 9" />
        </g>
      )}
      {mood === "oops" && (
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none">
          <path d="M58 109q12 -9 26 -5" />
          <path d="M142 109q-12 -9 -26 -5" />
          {/* droopy lids */}
          <path d="M60 116q13 -7 26 1" stroke="var(--mint)" strokeWidth="9" />
          <path d="M114 117q13 -8 26 -1" stroke="var(--mint)" strokeWidth="9" />
        </g>
      )}
    </g>
  );
}

function Mouth({ mood }: { mood: MascotMood }) {
  switch (mood) {
    case "frustrated":
      return <path d="M88 152q6 -7 12 0t12 0" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />;
    case "oops":
      return <ellipse cx="100" cy="151" rx="6" ry="7" fill={INK} />;
    case "calm":
      return <path d="M88 146q12 10 24 0" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />;
    case "cheering":
      return (
        <g>
          <path d="M82 142q18 26 36 0z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M92 154q8 -6 16 0q-8 6 -16 0z" fill="var(--coral)" />
        </g>
      );
    default:
      return <path d="M86 144q14 15 28 0" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />;
  }
}

/** GG, the class buddy. Tap it for a wiggle, a little heart or star, and a cheer. */
export function Mascot({
  mood = "curious",
  className,
  interactive = true,
  wave = false,
}: {
  mood?: MascotMood;
  className?: string;
  interactive?: boolean;
  wave?: boolean;
}) {
  const controls = useAnimationControls();
  const [pops, setPops] = useState<{ id: number; kind: "heart" | "star"; text: string }[]>([]);
  const counter = useRef(0);

  const onTap = useCallback(() => {
    if (!interactive) return;
    counter.current += 1;
    const id = counter.current;
    const text = CHEERS[(id - 1) % CHEERS.length] ?? "High-five!";
    setPops((p) => [...p.slice(-1), { id, kind: id % 2 === 0 ? "star" : "heart", text }]);
    void controls.start({
      rotate: [0, -10, 9, -6, 4, 0],
      y: [0, -22, 0, -9, 0],
      scale: [1, 1.07, 0.96, 1.03, 1],
      transition: { duration: 0.75, ease: "easeInOut" },
    });
    window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1900);
  }, [controls, interactive]);

  const raised = mood === "cheering";
  const shrug = mood === "oops";
  const cheek = mood === "frustrated" ? 13 : 10;
  const idle =
    mood === "calm" ? "animate-breathe" : mood === "curious" ? "animate-bob" : mood === "cheering" ? "animate-bob" : "";

  return (
    <div className={cn("relative inline-block w-40", className)}>
      <AnimatePresence>
        {pops.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 420, damping: 18 }}
            className="pointer-events-none absolute -top-2 left-1/2 z-40 w-max max-w-[220px] -translate-x-1/2 -translate-y-full rounded-full border-2 border-charcoal bg-card px-4 py-1.5 text-center font-display text-sm font-semibold text-charcoal shadow-toy"
            role="status"
          >
            <span className="mr-1.5 inline-block align-middle">
              {p.kind === "heart" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 21C5 15 2 11.5 2 7.8 2 5 4.2 3 6.8 3c2 0 3.8 1.1 5.2 3 1.4-1.9 3.2-3 5.2-3C19.8 3 22 5 22 7.8c0 3.7-3 7.2-10 13.2z" fill="var(--coral)" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.8 6.9L12 16.2 5.9 20l1.8-6.9L2.4 8.6l7-.5z" fill="var(--sunny-deep)" />
                </svg>
              )}
            </span>
            {p.text}
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button
        type="button"
        animate={controls}
        onClick={onTap}
        disabled={!interactive}
        aria-label={interactive ? "GG — tap for a cheer" : "GG"}
        className="block w-full rounded-[40%] bg-transparent p-0 disabled:cursor-default"
        style={{ transformOrigin: "50% 90%" }}
      >
        <svg viewBox="0 0 200 220" className="block h-auto w-full overflow-visible" aria-hidden>
          <defs>
            <radialGradient id="gg-body" cx="38%" cy="30%" r="80%">
              <stop offset="0%" stopColor="var(--mint-light)" />
              <stop offset="55%" stopColor="var(--mint)" />
              <stop offset="100%" stopColor="var(--mint-deep)" />
            </radialGradient>
          </defs>
          <ellipse cx="100" cy="210" rx="58" ry="7" fill="var(--charcoal)" opacity="0.12" />

          <g className={cn(idle, mood === "curious" && "animate-tilt")} style={{ ...box, transformOrigin: "50% 100%" }}>
            {/* steam puffs when frustrated */}
            {mood === "frustrated" && (
              <g fill="var(--pure)" stroke="var(--coral)" strokeWidth="2.5">
                <circle cx="160" cy="70" r="9" className="animate-steam" style={box} />
                <circle cx="172" cy="84" r="6" className="animate-steam" style={{ ...box, animationDelay: "0.5s" }} />
                <circle cx="42" cy="72" r="7" className="animate-steam" style={{ ...box, animationDelay: "0.9s" }} />
              </g>
            )}
            {/* golden sparkles when cheering */}
            {mood === "cheering" && (
              <g fill="var(--sunny)" stroke="var(--sunny-deep)" strokeWidth="1.5" strokeLinejoin="round">
                {[
                  [22, 40, 0],
                  [178, 34, 0.6],
                  [150, 4, 1.1],
                  [50, 8, 1.6],
                ].map(([x, y, d]) => (
                  <path
                    key={`${x}-${y}`}
                    d={`M${x} ${(y ?? 0) - 10}l3 7 7 3-7 3-3 7-3-7-7-3 7-3z`}
                    className="animate-twinkle"
                    style={{ ...box, animationDelay: `${d}s` }}
                  />
                ))}
              </g>
            )}

            {/* sprout */}
            <g className="animate-wave" style={{ ...box, transformOrigin: "50% 100%", animationDuration: "3.6s" }}>
              <path d="M100 66V40" stroke="var(--sprout-deep)" strokeWidth="5" strokeLinecap="round" />
              <path d="M100 42c0-12-6-18 0-26 6 8 0 14 0 26z" fill="var(--sprout)" />
              <path d="M98 50c-9 0-19-4-21-14 11-2 20 3 21 14z" fill="var(--sprout)" />
              <path d="M102 50c9 0 19-4 21-14-11-2-20 3-21 14z" fill="var(--sprout)" opacity="0.8" />
            </g>

            {/* feet */}
            <ellipse cx="74" cy="200" rx="20" ry="11" fill="var(--mint-deep)" />
            <ellipse cx="126" cy="200" rx="20" ry="11" fill="var(--mint-deep)" />

            {/* hands */}
            <g fill="var(--mint)" stroke="var(--mint-deep)" strokeWidth="3">
              <ellipse
                cx={raised ? 26 : shrug ? 24 : 30}
                cy={raised ? 92 : shrug ? 128 : 150}
                rx="14"
                ry="16"
                transform={raised ? "rotate(-25 26 92)" : shrug ? "rotate(-40 24 128)" : undefined}
              />
              <g className={wave ? "animate-wave" : undefined} style={{ ...box, transformOrigin: "20% 100%" }}>
                <ellipse
                  cx={raised || wave ? 174 : shrug ? 176 : 170}
                  cy={raised || wave ? 92 : shrug ? 128 : 150}
                  rx="14"
                  ry="16"
                  transform={
                    raised || wave ? "rotate(25 174 92)" : shrug ? "rotate(40 176 128)" : undefined
                  }
                />
              </g>
            </g>

            {/* body */}
            <path
              d="M100 62c44 0 72 30 72 74 0 42-28 68-72 68s-72-26-72-68c0-44 28-74 72-74z"
              fill="url(#gg-body)"
              stroke="var(--mint-deep)"
              strokeWidth="3.5"
            />
            <ellipse cx="100" cy="170" rx="36" ry="24" fill="var(--mint-light)" opacity="0.75" />
            <ellipse cx="68" cy="88" rx="16" ry="9" fill="var(--pure)" opacity="0.45" transform="rotate(-28 68 88)" />

            {/* cheeks */}
            <circle cx="52" cy="142" r={cheek} fill="var(--blush)" opacity="0.85" />
            <circle cx="148" cy="142" r={cheek} fill="var(--blush)" opacity="0.85" />

            <Eyes mood={mood} />
            <Mouth mood={mood} />
          </g>
        </svg>
      </motion.button>
    </div>
  );
}
