import { motion } from "motion/react";
import { useState } from "react";
import type { ChoiceIcon, MoodId, Outcome, SceneKind } from "@/lib/lessons";
import type { StickerType } from "@/lib/gg-state";
import { cn } from "@/lib/utils";

const INK = "var(--charcoal)";
const box = { transformBox: "fill-box", transformOrigin: "center" } as const;

/* ---------- small shared shapes ---------- */

function Mitt({ x, y, rot = 0, color = "var(--sunny)", s = 1 }: { x: number; y: number; rot?: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth="3" strokeLinejoin="round">
      <rect x="-13" y="-20" width="26" height="36" rx="12" fill={color} />
      <ellipse cx="-15" cy="2" rx="6" ry="10" fill={color} transform="rotate(-25 -15 2)" />
      <rect x="-10" y="14" width="20" height="10" rx="4" fill="var(--pure)" />
    </g>
  );
}

export function Cloud({ className, face = false }: { className?: string; face?: boolean }) {
  return (
    <svg viewBox="0 0 160 90" className={className} aria-hidden>
      <path
        d="M40 78c-18 0-30-11-30-25 0-13 10-23 23-24 4-15 18-25 34-25 15 0 28 8 33 21 3-1 6-2 10-2 17 0 30 12 30 28 0 15-12 27-28 27z"
        fill="var(--pure)"
        stroke="var(--sky-soft)"
        strokeWidth="4"
      />
      {face && (
        <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M58 48q6 6 12 0M90 48q6 6 12 0M72 60q8 7 16 0" />
        </g>
      )}
    </svg>
  );
}

/* ---------- emotion buttons ---------- */

export function EmotionIcon({ id, className }: { id: MoodId; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {id === "fired-up" && (
        <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M50 6c10 12 20 18 20 32 0 9-8 14-20 14s-20-5-20-14c0-8 6-11 9-18 3 5 5 6 7 6-1-7 0-13 4-20z" fill="var(--sunny)" className="animate-breathe" style={{ ...box, transformOrigin: "50% 100%", animationDuration: "1.4s" }} />
          <path d="M10 94l26-48h28l26 48z" fill="var(--coral)" />
          <path d="M36 46h28l5 10c-6 6-10-2-15 4-5 5-9-5-14 0-3 3-6 0-9-4z" fill="var(--sunny)" />
          <g strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M36 68l8 4M64 68l-8 4" />
            <path d="M43 84q7 -7 14 0" />
          </g>
        </g>
      )}
      {id === "left-out" && (
        <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M28 60c-11 0-18-7-18-16 0-8 6-14 14-15 3-10 12-17 23-17 10 0 18 5 22 14 12-1 21 7 21 17s-8 17-18 17z" fill="var(--pure)" />
          <g fill="none">
            <path d="M36 40q5 -5 10 0M56 40q5 -5 10 0M44 52q7 -6 14 0" />
          </g>
          <g fill="var(--sky)" strokeWidth="3">
            <path d="M30 70c4 6 5 9 5 11a5 5 0 01-10 0c0-2 1-5 5-11z" className="animate-float" style={box} />
            <path d="M52 74c4 6 5 9 5 11a5 5 0 01-10 0c0-2 1-5 5-11z" className="animate-float" style={{ ...box, animationDelay: "0.6s" }} />
            <path d="M74 70c4 6 5 9 5 11a5 5 0 01-10 0c0-2 1-5 5-11z" className="animate-float" style={{ ...box, animationDelay: "1.2s" }} />
          </g>
        </g>
      )}
      {id === "impatient" && (
        <g fill="none" stroke={INK} strokeLinecap="round">
          <g className="animate-tilt" style={{ ...box, animationDuration: "1.8s" }}>
            <path d="M50 50m-4 0a4 4 0 108 0 12 12 0 10-24 0 22 22 0 1044 0 32 32 0 10-64 0" stroke="var(--sunny-deep)" strokeWidth="11" />
            <path d="M50 50m-4 0a4 4 0 108 0 12 12 0 10-24 0 22 22 0 1044 0 32 32 0 10-64 0" stroke="var(--sunny)" strokeWidth="6" />
          </g>
          <path d="M6 22h18M4 84h14M80 90h14" strokeWidth="4" />
        </g>
      )}
    </svg>
  );
}

/* ---------- choice card glyphs ---------- */

export function ChoiceGlyph({ icon, className }: { icon: ChoiceIcon; className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {icon === "grab" && (
          <>
            <rect x="34" y="42" width="30" height="30" rx="6" fill="var(--sunny)" transform="rotate(12 49 57)" />
            <Mitt x={30} y={32} rot={125} color="var(--pure)" />
            <path d="M60 14l6-6M66 26h8M52 8V2" fill="none" />
          </>
        )}
        {icon === "breath" && (
          <>
            <path d="M40 8c15 0 25 10 25 24S54 58 40 58 15 46 15 32 25 8 40 8z" fill="var(--pure)" />
            <path d="M36 58l4 6 4-6M40 64c-6 6 6 8 0 14" fill="none" />
            <path d="M29 30q5 5 10 0M43 30q5 5 10 0M33 41q7 6 14 0" fill="none" />
          </>
        )}
        {icon === "ask" && (
          <>
            <path d="M12 12h46a8 8 0 018 8v22a8 8 0 01-8 8H38L24 64V50H12a8 8 0 01-8-8V20a8 8 0 018-8z" fill="var(--pure)" />
            <path d="M27 25c0-9 16-9 16 0 0 6-8 5-8 12" fill="none" strokeWidth="4.5" />
            <circle cx="35" cy="43" r="1.6" fill={INK} />
            <Mitt x={64} y={56} rot={15} color="var(--sunny)" s={0.75} />
          </>
        )}
        {icon === "trade" && (
          <>
            <circle cx="18" cy="24" r="11" fill="var(--lavender)" />
            <rect x="52" y="45" width="21" height="21" rx="5" fill="var(--sunny)" />
            <path d="M34 20h26l-7-7M60 20l-7 7" fill="none" strokeWidth="4.5" />
            <path d="M46 58H20l7-7M20 58l7 7" fill="none" strokeWidth="4.5" />
          </>
        )}
        {icon === "stomp" && (
          <>
            <path d="M26 8h20v34h16a10 10 0 0110 10v8H26z" fill="var(--pure)" />
            <path d="M26 60h46v8H26z" fill={INK} />
            <path d="M14 70l-8 6M12 58H2M18 46l-8-6" fill="none" strokeWidth="4" />
          </>
        )}
        {icon === "highfive" && (
          <>
            <Mitt x={26} y={44} rot={20} color="var(--sunny)" />
            <Mitt x={54} y={44} rot={-20} color="var(--pure)" />
            <path d="M40 12V4M30 16l-5-6M50 16l5-6" fill="none" strokeWidth="4" />
          </>
        )}
        {icon === "push" && (
          <>
            <rect x="44" y="30" width="28" height="28" rx="6" fill="var(--sunny)" transform="rotate(24 58 44)" />
            <path d="M6 44h28M24 32l12 12-12 12" fill="none" strokeWidth="6" />
            <path d="M70 14l4-6M76 24h-6" fill="none" />
          </>
        )}
        {icon === "shout" && (
          <>
            <path d="M40 6l8 12 13-7-2 15 15 3-11 10 9 12-15 1 1 15-13-8-8 13-6-14-14 4 5-14-14-6 13-8-7-13 15 2z" fill="var(--sunny)" />
            <path d="M34 28v14M46 28v14" fill="none" strokeWidth="5" />
            <circle cx="34" cy="51" r="2" fill={INK} />
            <circle cx="46" cy="51" r="2" fill={INK} />
          </>
        )}
        {icon === "kind" && (
          <>
            <path d="M14 10h52a8 8 0 018 8v28a8 8 0 01-8 8H42L26 70V54H14a8 8 0 01-8-8V18a8 8 0 018-8z" fill="var(--pure)" />
            <path d="M40 46c-9-7-13-11-13-16 0-4 3-7 7-7 2 0 5 1 6 4 1-3 4-4 6-4 4 0 7 3 7 7 0 5-4 9-13 16z" fill="var(--coral)" />
          </>
        )}
        {icon === "thumb" && (
          <>
            <rect x="10" y="36" width="14" height="32" rx="5" fill="var(--pure)" />
            <path d="M24 40c8-4 10-12 10-22 0-8 12-8 12 2 0 6-1 10-2 14h18c8 0 9 9 4 11 4 3 3 9-2 10 3 3 1 9-4 9 1 4-2 6-6 6H34c-4 0-7-2-10-4z" fill="var(--sunny)" />
          </>
        )}
      </g>
    </svg>
  );
}

/* ---------- squad board stickers ---------- */

export function StickerArt({ type, className }: { type: StickerType; className?: string }) {
  const cut = { stroke: "var(--pure)", strokeWidth: 9, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  return (
    <svg viewBox="0 0 80 80" className={cn("overflow-visible", className)} aria-hidden>
      {type === "calm-cloud" && (
        <>
          <path d="M22 62c-10 0-17-7-17-16 0-8 6-14 14-15 3-10 11-16 21-16s17 5 21 13c10 0 17 8 17 17s-8 17-18 17z" fill="var(--sky)" {...cut} />
          <path d="M28 42q5 5 10 0M44 42q5 5 10 0M34 52q7 6 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {type === "high-five" && (
        <>
          <path d="M26 30V16a5 5 0 0110 0v-4a5 5 0 0110 0v4a5 5 0 0110 0v8a5 5 0 0110 0v22c0 16-9 26-23 26-10 0-15-5-20-13L10 42c-3-6 4-10 8-5z" fill="var(--coral)" {...cut} />
          <path d="M36 16v18M46 16v18M56 24v12" fill="none" stroke="var(--coral-deep)" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {type === "kind-sprout" && (
        <>
          <g {...cut} fill="var(--sprout)">
            <path d="M37 76V44h6v32z" />
            <path d="M40 46c0-16-9-24 0-36 9 12 0 20 0 36z" />
            <path d="M38 54C26 54 12 48 9 34c15-3 28 5 29 20z" />
            <path d="M42 54c12 0 26-6 29-20-15-3-28 5-29 20z" />
          </g>
          <path d="M40 40V20M32 50c-6-4-12-7-18-10M48 50c6-4 12-7 18-10" stroke="var(--pure)" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      )}
      {type === "gg-star" && (
        <>
          <path d="M40 5l10 23 25 2-19 16 6 25-22-13-22 13 6-25L5 30l25-2z" fill="var(--sunny)" {...cut} />
          <path d="M31 36q4 -5 8 0M41 36q4 -5 8 0M33 46q7 7 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {type === "family-leaf" && (
        <>
          <path d="M40 76C14 64 6 40 12 10c30 0 56 12 56 38 0 14-10 24-28 28z" fill="var(--sprout)" {...cut} />
          <path d="M22 22c10 14 16 30 18 50" fill="none" stroke="var(--sprout-deep)" strokeWidth="3" strokeLinecap="round" />
          <path d="M44 50c-7-5-10-8-10-12 0-3 2-5 5-5 2 0 4 1 5 3 1-2 3-3 5-3 3 0 5 2 5 5 0 4-3 7-10 12z" fill="var(--pure)" />
        </>
      )}
    </svg>
  );
}

/* ---------- lesson scenes: tappable props that scatter, glow or tidy up ---------- */

type PieceKind = "block" | "crayon" | "board" | "token" | "die" | "buddy" | "ball" | "bubble" | "plate" | "cookie";
type Pose = { x: number; y: number; r: number };
type Piece = { kind: PieceKind; color: string; messy: Pose; tidy: Pose; fixed?: boolean };

const C = {
  coral: "var(--coral)",
  sky: "var(--sky)",
  sunny: "var(--sunny)",
  lav: "var(--lavender)",
  sprout: "var(--sprout)",
  wood: "var(--wood)",
};

const p = (x: number, y: number, r = 0): Pose => ({ x, y, r });

const SCENES: Record<SceneKind, Piece[]> = {
  blocks: [
    { kind: "block", color: C.coral, messy: p(96, 236, -24), tidy: p(152, 236) },
    { kind: "block", color: C.sky, messy: p(170, 246, 16), tidy: p(200, 236) },
    { kind: "block", color: C.sunny, messy: p(262, 240, 38), tidy: p(248, 236) },
    { kind: "block", color: C.lav, messy: p(216, 196, -52), tidy: p(176, 188) },
    { kind: "block", color: C.sprout, messy: p(128, 190, 64), tidy: p(224, 188) },
    { kind: "block", color: C.wood, messy: p(310, 232, -14), tidy: p(200, 140) },
  ],
  crayons: [
    { kind: "crayon", color: C.coral, messy: p(100, 226, 70), tidy: p(140, 200) },
    { kind: "crayon", color: C.sunny, messy: p(160, 190, -36), tidy: p(170, 200) },
    { kind: "crayon", color: C.sprout, messy: p(196, 244, 100), tidy: p(200, 200) },
    { kind: "crayon", color: C.sky, messy: p(252, 204, 24), tidy: p(230, 200) },
    { kind: "crayon", color: C.lav, messy: p(306, 236, -68), tidy: p(260, 200) },
  ],
  game: [
    { kind: "board", color: C.sprout, messy: p(200, 214, 17), tidy: p(200, 206), fixed: true },
    { kind: "token", color: C.coral, messy: p(92, 244, 0), tidy: p(162, 200) },
    { kind: "token", color: C.sky, messy: p(306, 248, 0), tidy: p(200, 226) },
    { kind: "token", color: C.lav, messy: p(268, 170, 0), tidy: p(238, 196) },
    { kind: "die", color: C.sunny, messy: p(130, 180, -34), tidy: p(306, 232, 8) },
  ],
  queue: [
    { kind: "buddy", color: C.lav, messy: p(170, 210, -14), tidy: p(112, 222) },
    { kind: "buddy", color: C.sunny, messy: p(204, 236, 12), tidy: p(170, 222) },
    { kind: "buddy", color: C.sky, messy: p(232, 204, -8), tidy: p(228, 222) },
    { kind: "buddy", color: C.coral, messy: p(196, 184, 18), tidy: p(286, 222) },
    { kind: "ball", color: C.sprout, messy: p(300, 244, 30), tidy: p(60, 236) },
  ],
  words: [
    { kind: "bubble", color: C.coral, messy: p(120, 180, -18), tidy: p(130, 176) },
    { kind: "bubble", color: C.sunny, messy: p(250, 168, 22), tidy: p(270, 176) },
    { kind: "bubble", color: C.sky, messy: p(196, 240, -8), tidy: p(200, 236) },
  ],
  cookies: [
    { kind: "plate", color: "var(--pure)", messy: p(200, 226, 0), tidy: p(200, 226), fixed: true },
    { kind: "cookie", color: C.wood, messy: p(84, 244, -30), tidy: p(170, 216) },
    { kind: "cookie", color: C.wood, messy: p(316, 240, 40), tidy: p(230, 216) },
    { kind: "cookie", color: C.wood, messy: p(138, 176, 80), tidy: p(200, 234) },
    { kind: "cookie", color: C.wood, messy: p(274, 180, -60), tidy: p(200, 200) },
  ],
};

function PieceArt({ kind, color, happy }: { kind: PieceKind; color: string; happy: boolean }) {
  const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (kind) {
    case "block":
      return (
        <g {...s}>
          <rect x="-23" y="-23" width="46" height="46" rx="8" fill={color} />
          <rect x="-15" y="-16" width="30" height="8" rx="4" fill="var(--pure)" opacity="0.45" stroke="none" />
          <circle r="7" cy="6" fill="var(--pure)" opacity="0.6" stroke="none" />
        </g>
      );
    case "crayon":
      return (
        <g {...s}>
          <rect x="-9" y="-30" width="18" height="60" rx="4" fill={color} />
          <path d="M-9 -30L0 -50L9 -30z" fill={color} />
          <rect x="-9" y="-12" width="18" height="22" fill="var(--pure)" opacity="0.5" stroke="none" />
        </g>
      );
    case "board":
      return (
        <g {...s}>
          <rect x="-74" y="-46" width="148" height="92" rx="14" fill="var(--pure)" />
          <path d="M-56 26c0-40 30-56 56-26s56 12 56-26" fill="none" stroke={color} strokeWidth="10" strokeDasharray="2 16" />
          <path d="M48 -30l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="var(--sunny)" strokeWidth="2" />
        </g>
      );
    case "token":
      return (
        <g {...s}>
          <ellipse cy="10" rx="15" ry="6" fill={color} />
          <path d="M-9 8c0-10 2-14 9-22 7 8 9 12 9 22z" fill={color} />
          <circle cy="-17" r="9" fill={color} />
        </g>
      );
    case "die":
      return (
        <g {...s}>
          <rect x="-20" y="-20" width="40" height="40" rx="9" fill="var(--pure)" />
          <g fill={INK} stroke="none">
            <circle cx="-9" cy="-9" r="3.4" />
            <circle r="3.4" />
            <circle cx="9" cy="9" r="3.4" />
          </g>
        </g>
      );
    case "buddy":
      return (
        <g {...s}>
          <path d="M0 -26c16 0 25 11 25 26 0 14-9 24-25 24s-25-10-25-24c0-15 9-26 25-26z" fill={color} />
          <circle cx="-8" cy="-4" r="3" fill={INK} stroke="none" />
          <circle cx="8" cy="-4" r="3" fill={INK} stroke="none" />
          <path d={happy ? "M-7 7q7 7 14 0" : "M-6 9h12"} fill="none" />
        </g>
      );
    case "ball":
      return (
        <g {...s}>
          <circle r="20" fill={color} />
          <path d="M-18 -8q18 12 36 0M-18 8q18 -12 36 0" fill="none" stroke="var(--pure)" strokeWidth="3" />
        </g>
      );
    case "bubble":
      return (
        <g {...s}>
          <path d="M-40 -26h80a10 10 0 0110 10v24a10 10 0 01-10 10h-34l-16 14v-14h-30a10 10 0 01-10-10v-24a10 10 0 0110-10z" fill={happy ? "var(--pure)" : color} />
          {happy ? (
            <path d="M0 10c-10-7-14-11-14-16 0-4 3-7 7-7 3 0 5 2 7 4 2-2 4-4 7-4 4 0 7 3 7 7 0 5-4 9-14 16z" fill={color} />
          ) : (
            <path d="M-26 -4l8-8 8 8 8-8 8 8 8-8 8 8" fill="none" strokeWidth="4" />
          )}
        </g>
      );
    case "plate":
      return (
        <g {...s}>
          <ellipse rx="82" ry="34" fill={color} />
          <ellipse rx="58" ry="22" fill="none" stroke="var(--sky-soft)" />
        </g>
      );
    case "cookie":
      return (
        <g {...s}>
          <circle r="20" fill={color} />
          <g fill="var(--wood-deep)" stroke="none">
            <circle cx="-7" cy="-6" r="3.5" />
            <circle cx="8" cy="-2" r="3.5" />
            <circle cx="-2" cy="9" r="3.5" />
            <circle cx="9" cy="10" r="2.5" />
          </g>
        </g>
      );
  }
}

function ScenePiece({ piece, mode, index }: { piece: Piece; mode: SceneMode; index: number }) {
  const [wiggle, setWiggle] = useState(0);
  const pose: Pose =
    mode === "cheer"
      ? piece.tidy
      : mode === "oops" && !piece.fixed
        ? {
            x: 200 + (piece.messy.x - 200) * 1.42,
            y: piece.messy.y + (index % 2 === 0 ? 14 : -6),
            r: piece.messy.r * 1.8 + 30,
          }
        : mode === "calm"
          ? { ...piece.messy, r: piece.messy.r * 0.35 }
          : piece.messy;

  return (
    <motion.g
      initial={false}
      animate={{ x: pose.x, y: pose.y, rotate: pose.r }}
      transition={{ type: "spring", stiffness: mode === "cheer" ? 150 : 110, damping: 13, delay: mode === "cheer" ? index * 0.09 : 0 }}
    >
      <motion.g
        key={wiggle}
        initial={false}
        animate={wiggle ? { rotate: [0, -16, 14, -8, 0], scale: [1, 1.18, 1.05, 1.1, 1], y: [0, -12, 0, -4, 0] } : {}}
        transition={{ duration: 0.6 }}
        onClick={() => setWiggle((w) => w + 1)}
        style={{ cursor: "pointer" }}
        role="button"
        aria-label="Wiggle"
      >
        <PieceArt kind={piece.kind} color={piece.color} happy={mode === "cheer"} />
      </motion.g>
    </motion.g>
  );
}

export type SceneMode = "idle" | Outcome;

/** The story props on the classroom mat, plus a little friend who reacts to GG's move. */
export function LessonScene({ scene, mode, className }: { scene: SceneKind; mode: SceneMode; className?: string }) {
  const pieces = SCENES[scene];
  const friendX = mode === "oops" ? 372 : mode === "cheer" ? 330 : 346;
  return (
    <svg viewBox="0 0 400 300" className={cn("overflow-visible", className)} role="img" aria-label="Story props on the classroom mat">
      <ellipse cx="200" cy="246" rx="188" ry="46" fill="var(--lavender-soft)" stroke="var(--lavender)" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" />
      {mode === "calm" && (
        <ellipse cx="200" cy="214" rx="150" ry="70" fill="var(--sky)" opacity="0.28" className="animate-breathe" style={{ ...box, animationDuration: "3s" }} />
      )}
      {mode === "cheer" && (
        <g fill="var(--sunny)" stroke="var(--sunny-deep)" strokeWidth="1.5">
          {[
            [70, 120],
            [330, 110],
            [200, 70],
            [120, 70],
            [282, 60],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x} ${(y ?? 0) - 12}l4 8 8 4-8 4-4 8-4-8-8-4 8-4z`} className="animate-twinkle" style={{ ...box, animationDelay: `${i * 0.3}s` }} />
          ))}
        </g>
      )}
      {pieces.map((piece, i) => (
        <ScenePiece key={i} piece={piece} mode={mode} index={i} />
      ))}

      {/* GG's friend */}
      <motion.g initial={false} animate={{ x: friendX, y: mode === "cheer" ? [128, 112, 128] : 128, scale: mode === "oops" ? 0.86 : 1 }} transition={{ type: "spring", stiffness: 120, damping: 12 }}>
        <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -34c20 0 32 14 32 34 0 18-12 30-32 30s-32-12-32-30c0-20 12-34 32-34z" fill="var(--lavender)" />
          <circle cx="-18" cy="6" r="6" fill="var(--blush)" stroke="none" opacity="0.8" />
          <circle cx="18" cy="6" r="6" fill="var(--blush)" stroke="none" opacity="0.8" />
          {mode === "cheer" ? (
            <path d="M-15 -4q5 -7 10 0M5 -4q5 -7 10 0M-9 8q9 10 18 0" fill="none" />
          ) : mode === "oops" ? (
            <>
              <circle cx="-10" cy="-4" r="3.5" fill={INK} stroke="none" />
              <circle cx="10" cy="-4" r="3.5" fill={INK} stroke="none" />
              <path d="M-17 -13l10 -3M17 -13l-10 -3M-8 14q8 -8 16 0" fill="none" />
              <path d="M16 2c3 5 4 7 4 9a4 4 0 01-8 0c0-2 1-4 4-9z" fill="var(--sky)" strokeWidth="2" />
            </>
          ) : (
            <>
              <circle cx="-10" cy="-4" r="3.5" fill={INK} stroke="none" />
              <circle cx="10" cy="-4" r="3.5" fill={INK} stroke="none" />
              <path d="M-7 10q7 5 14 0" fill="none" />
            </>
          )}
        </g>
      </motion.g>
    </svg>
  );
}

/* ---------- full-bleed backdrops ---------- */

export function ClassroomBackdrop() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <rect width="1600" height="900" fill="var(--sunny-soft)" />
      <rect y="600" width="1600" height="300" fill="var(--wood)" opacity="0.55" />
      <rect y="592" width="1600" height="16" fill="var(--wood-deep)" opacity="0.5" />
      {/* window */}
      <g transform="translate(1130 90)">
        <rect width="340" height="260" rx="28" fill="var(--sky-soft)" stroke="var(--pure)" strokeWidth="18" />
        <path d="M170 0v260M0 130h340" stroke="var(--pure)" strokeWidth="12" />
        <circle cx="258" cy="66" r="34" fill="var(--sunny)" />
        <path d="M30 220c40-50 80-50 120 0s80 50 160-10v50H30z" fill="var(--hill)" />
      </g>
      {/* bunting */}
      <path d="M0 60q400 110 800 40t800 20" fill="none" stroke="var(--charcoal)" strokeWidth="4" opacity="0.35" />
      {[
        [90, 84, "var(--coral)"],
        [230, 112, "var(--sunny)"],
        [370, 128, "var(--sky)"],
        [510, 130, "var(--lavender)"],
        [650, 118, "var(--sprout)"],
        [790, 100, "var(--coral)"],
        [930, 84, "var(--sunny)"],
        [1070, 76, "var(--sky)"],
      ].map(([x, y, c]) => (
        <path key={String(x)} d={`M${Number(x) - 34} ${Number(y) - 6}h68l-34 62z`} fill={String(c)} stroke="var(--pure)" strokeWidth="5" strokeLinejoin="round" />
      ))}
      {/* shelf */}
      <g transform="translate(70 360)">
        <rect width="330" height="20" rx="8" fill="var(--wood-deep)" />
        <rect x="24" y="-74" width="40" height="74" rx="6" fill="var(--coral)" />
        <rect x="68" y="-92" width="34" height="92" rx="6" fill="var(--sky)" />
        <rect x="106" y="-66" width="44" height="66" rx="6" fill="var(--sunny)" />
        <rect x="154" y="-84" width="30" height="84" rx="6" fill="var(--lavender)" />
        <circle cx="262" cy="-36" r="36" fill="var(--sprout)" />
        <path d="M230 -36q32 22 64 0" stroke="var(--pure)" strokeWidth="6" fill="none" />
      </g>
      {/* rug */}
      <ellipse cx="800" cy="770" rx="700" ry="150" fill="var(--sprout-soft)" stroke="var(--sprout)" strokeWidth="8" strokeDasharray="6 26" strokeLinecap="round" />
    </svg>
  );
}

export function HillsBackdrop({ tree = false }: { tree?: boolean }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <linearGradient id="gg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--sky-soft)" />
          <stop offset="70%" stopColor="var(--cream)" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#gg-sky)" />
      <path d="M0 640c220-150 470-150 700-30s560 110 900-70v360H0z" fill="var(--hill)" opacity="0.6" />
      <path d="M0 740c260-130 520-110 800-20s520 50 800-60v240H0z" fill="var(--hill)" />
      <path d="M0 830c300-80 620-70 900-20s480 10 700-40v130H0z" fill="var(--hill-deep)" />
      {tree && (
        <g transform="translate(800 0)">
          <path d="M-46 800c22-120 18-230 4-330h84c-14 100-18 210 4 330z" fill="var(--wood-deep)" />
          <path d="M-20 520c-40-30-80-34-120-30M24 500c40-40 90-50 130-44" stroke="var(--wood-deep)" strokeWidth="26" strokeLinecap="round" fill="none" />
          <g fill="var(--sprout)" stroke="var(--sprout-deep)" strokeWidth="6">
            <circle cx="-230" cy="330" r="150" />
            <circle cx="230" cy="320" r="160" />
            <circle cx="0" cy="210" r="210" />
            <circle cx="-120" cy="430" r="120" />
            <circle cx="130" cy="430" r="126" />
          </g>
          <g fill="var(--pure)" opacity="0.22">
            <circle cx="-60" cy="120" r="70" />
            <circle cx="210" cy="250" r="50" />
            <circle cx="-250" cy="280" r="46" />
          </g>
        </g>
      )}
      {/* flowers */}
      {[
        [140, 810, "var(--coral)"],
        [330, 846, "var(--sunny)"],
        [560, 800, "var(--lavender)"],
        [1080, 826, "var(--coral)"],
        [1290, 790, "var(--sunny)"],
        [1470, 840, "var(--lavender)"],
      ].map(([x, y, c]) => (
        <g key={String(x)} transform={`translate(${x} ${y})`}>
          <path d="M0 0v44" stroke="var(--sprout-deep)" strokeWidth="6" strokeLinecap="round" />
          <g fill={String(c)}>
            <circle cx="0" cy="-14" r="11" />
            <circle cx="13" cy="-2" r="11" />
            <circle cx="-13" cy="-2" r="11" />
            <circle cx="8" cy="12" r="11" />
            <circle cx="-8" cy="12" r="11" />
          </g>
          <circle r="8" fill="var(--pure)" />
        </g>
      ))}
    </svg>
  );
}

export function SunFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <g className="animate-tilt" style={{ ...box, animationDuration: "9s" }} stroke="var(--sunny-deep)" strokeWidth="7" strokeLinecap="round">
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <path key={i} d={`M${60 + Math.cos(a) * 44} ${60 + Math.sin(a) * 44}L${60 + Math.cos(a) * 54} ${60 + Math.sin(a) * 54}`} />;
        })}
      </g>
      <circle cx="60" cy="60" r="34" fill="var(--sunny)" stroke="var(--sunny-deep)" strokeWidth="4" />
      <circle cx="42" cy="68" r="6" fill="var(--blush)" opacity="0.7" />
      <circle cx="78" cy="68" r="6" fill="var(--blush)" opacity="0.7" />
      <path d="M44 56q5 -6 10 0M66 56q5 -6 10 0M50 68q10 9 20 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
