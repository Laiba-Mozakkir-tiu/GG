import { DEFAULT_LESSON_ID, LESSONS, getLesson } from "./lessons";

export const CLASS_INFO = {
  className: "Class 1-B",
  classCode: "GG-1B24",
  teacher: "Ms. Sharma",
  teacherEmail: "ms.sharma@greenwood.edu",
  student: "Aarav",
  parent: "Ananya Mehta",
  parentEmail: "ananya.mehta@email.com",
} as const;

export const TIMER_SECONDS = 600;
export const STAGES = [
  { id: 1, label: "Mood", preview: "Story & mood check-in" },
  { id: 2, label: "Move", preview: "Picking GG's move" },
  { id: 3, label: "Floor Play", preview: "Floor play timer" },
  { id: 4, label: "Squad Board", preview: "Class Squad Board" },
] as const;
export type Stage = 1 | 2 | 3 | 4;

export type StickerType = "calm-cloud" | "high-five" | "kind-sprout" | "gg-star" | "family-leaf";
export type Sticker = {
  id: string;
  type: StickerType;
  label: string;
  color: string;
  /** Position in percent of the board canvas. */
  x: number;
  y: number;
  rotation: number;
};

export const STICKER_TRAY: readonly { type: StickerType; label: string; color: string }[] = [
  { type: "calm-cloud", label: "Calm Cloud", color: "var(--sky)" },
  { type: "high-five", label: "Team High-Five", color: "var(--coral)" },
  { type: "kind-sprout", label: "Kind Sprout", color: "var(--sprout)" },
  { type: "gg-star", label: "Good Game Star", color: "var(--sunny)" },
];

export type ClassPulse = "smooth" | "one-reset" | "tough";
export type LessonStatus = "idle" | "live" | "finished";
export type QuestStatus = "pending" | "played" | "tough-day";

export type GGState = {
  selectedLessonId: string;
  autoPick: { lessonId: string; reason: string };
  lessonStatus: LessonStatus;
  smartboardStage: Stage;
  isCalmResetActive: boolean;
  timerSecondsLeft: number;
  isTimerRunning: boolean;
  calmSoundEnabled: boolean;

  classPulse: ClassPulse | null;
  voiceCaptured: boolean;
  draftSummary: string;
  privateNotes: { aarav: string; anaya: string };
  parentUpdateSent: boolean;
  approvedLessonId: string | null;
  approvedClassSummary: string | null;
  approvedAaravNote: string | null;

  stickers: Sticker[];
  completedSteps: [boolean, boolean, boolean];
  questStatus: QuestStatus;
};

const SEED_STICKERS: Sticker[] = [
  { id: "seed-1", type: "calm-cloud", label: "Calm Cloud", color: "var(--sky)", x: 24, y: 30, rotation: -8 },
  { id: "seed-2", type: "gg-star", label: "Good Game Star", color: "var(--sunny)", x: 47, y: 22, rotation: 10 },
  { id: "seed-3", type: "kind-sprout", label: "Kind Sprout", color: "var(--sprout)", x: 72, y: 62, rotation: -5 },
  { id: "seed-4", type: "high-five", label: "Team High-Five", color: "var(--coral)", x: 58, y: 42, rotation: 7 },
  { id: "seed-5", type: "kind-sprout", label: "Kind Sprout", color: "var(--sprout)", x: 16, y: 66, rotation: 12 },
];

export function createDefaultState(): GGState {
  const lesson = getLesson(DEFAULT_LESSON_ID);
  return {
    selectedLessonId: lesson.id,
    autoPick: { lessonId: lesson.id, reason: lesson.reason },
    lessonStatus: "idle",
    smartboardStage: 1,
    isCalmResetActive: false,
    timerSecondsLeft: TIMER_SECONDS,
    isTimerRunning: false,
    calmSoundEnabled: false,
    classPulse: null,
    voiceCaptured: false,
    draftSummary: "",
    privateNotes: { aarav: "", anaya: "" },
    parentUpdateSent: false,
    approvedLessonId: null,
    approvedClassSummary: null,
    approvedAaravNote: null,
    stickers: SEED_STICKERS.map((s) => ({ ...s })),
    completedSteps: [false, false, false],
    questStatus: "pending",
  };
}

/** The class code is accepted in any letter case, ignoring surrounding spaces. */
export function isValidClassCode(input: string): boolean {
  return input.trim().toUpperCase() === CLASS_INFO.classCode;
}

export function clampStage(n: number): Stage {
  if (n <= 1) return 1;
  if (n >= 4) return 4;
  return n === 2 ? 2 : 3;
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function startLesson(state: GGState): GGState {
  return {
    ...state,
    lessonStatus: "live",
    smartboardStage: 1,
    isCalmResetActive: false,
    timerSecondsLeft: TIMER_SECONDS,
    isTimerRunning: false,
    classPulse: null,
    voiceCaptured: false,
    draftSummary: "",
    privateNotes: { aarav: "", anaya: "" },
    parentUpdateSent: false,
  };
}

/** Moving the board to a stage; floor play (stage 3) starts its timer. */
export function goToStage(state: GGState, stage: Stage): GGState {
  return {
    ...state,
    smartboardStage: stage,
    isTimerRunning: stage === 3 && state.timerSecondsLeft > 0,
  };
}

export function tickTimer(state: GGState): GGState {
  if (!state.isTimerRunning || state.isCalmResetActive || state.smartboardStage !== 3) return state;
  const next = Math.max(0, state.timerSecondsLeft - 1);
  return { ...state, timerSecondsLeft: next, isTimerRunning: next > 0 };
}

export function finishLesson(state: GGState): GGState {
  return {
    ...state,
    lessonStatus: "finished",
    smartboardStage: 4,
    isCalmResetActive: false,
    isTimerRunning: false,
  };
}

/** Fills the editable parent drafts from the lesson after the teacher's voice wrap-up. */
export function captureVoiceSummary(state: GGState): GGState {
  const lesson = getLesson(state.selectedLessonId);
  return {
    ...state,
    voiceCaptured: true,
    draftSummary: lesson.summary,
    privateNotes: { aarav: lesson.aaravNote, anaya: lesson.anayaNote },
  };
}

/** Sends the approved drafts to parents and opens a fresh weekend quest. */
export function approveAndSend(state: GGState): GGState {
  return {
    ...state,
    parentUpdateSent: true,
    approvedLessonId: state.selectedLessonId,
    approvedClassSummary: state.draftSummary.trim(),
    approvedAaravNote: state.privateNotes.aarav.trim(),
    completedSteps: [false, false, false],
    questStatus: "pending",
  };
}

/** GG's pick for next time, adapted to how today's class went. */
export function nextAutoPick(
  lessonId: string,
  pulse: ClassPulse | null,
): { lessonId: string; reason: string } {
  const current = getLesson(lessonId);
  if (pulse === "tough") {
    return {
      lessonId: current.id,
      reason: "Last session was a tough one, so we'll practise this again gently.",
    };
  }
  const index = LESSONS.findIndex((l) => l.id === current.id);
  const next = LESSONS[(index + 1) % LESSONS.length] ?? current;
  return {
    lessonId: next.id,
    reason:
      pulse === "one-reset"
        ? "One calm reset last time — the class is ready to build on it."
        : "Last session went smoothly — time for the next skill.",
  };
}

export function backToPlan(state: GGState): GGState {
  const pick = nextAutoPick(state.selectedLessonId, state.classPulse);
  return {
    ...state,
    lessonStatus: "idle",
    smartboardStage: 1,
    timerSecondsLeft: TIMER_SECONDS,
    isTimerRunning: false,
    isCalmResetActive: false,
    classPulse: null,
    voiceCaptured: false,
    draftSummary: "",
    privateNotes: { aarav: "", anaya: "" },
    parentUpdateSent: false,
    selectedLessonId: pick.lessonId,
    autoPick: pick,
  };
}

export function placeSticker(
  state: GGState,
  type: StickerType,
  x: number,
  y: number,
  id: string,
  rotation: number,
): GGState {
  const def = STICKER_TRAY.find((s) => s.type === type);
  if (!def) return state;
  const sticker: Sticker = {
    id,
    type,
    label: def.label,
    color: def.color,
    x: Math.min(94, Math.max(6, x)),
    y: Math.min(90, Math.max(8, y)),
    rotation,
  };
  return { ...state, stickers: [...state.stickers, sticker] };
}

export function hasFamilyLeaf(state: GGState): boolean {
  return state.stickers.some((s) => s.type === "family-leaf");
}

/** "We Played It!" adds exactly one Family Leaf to the class Squad Board. */
export function markQuestPlayed(state: GGState): GGState {
  const stickers = hasFamilyLeaf(state)
    ? state.stickers
    : [
        ...state.stickers,
        {
          id: "family-leaf",
          type: "family-leaf" as const,
          label: "Family Leaf",
          color: "var(--sprout)",
          x: 40,
          y: 36,
          rotation: -6,
        },
      ];
  return { ...state, questStatus: "played", stickers };
}

export function markToughDay(state: GGState): GGState {
  return { ...state, questStatus: "tough-day" };
}

export function toggleQuestStep(state: GGState, index: 0 | 1 | 2): GGState {
  const steps: [boolean, boolean, boolean] = [...state.completedSteps];
  steps[index] = !steps[index];
  return { ...state, completedSteps: steps };
}

/** What the parent sees: the teacher's approved update, or the default lesson's. */
export function parentUpdate(state: GGState) {
  const lesson = getLesson(state.approvedLessonId ?? DEFAULT_LESSON_ID);
  return {
    lesson,
    summary: state.approvedClassSummary || lesson.summary,
    privateNote: state.approvedAaravNote || lesson.aaravNote,
  };
}

/** Merges whatever was stored with current defaults so older saves keep working. */
export function reviveState(raw: unknown): GGState {
  const base = createDefaultState();
  if (!raw || typeof raw !== "object") return base;
  const merged = { ...base, ...(raw as Partial<GGState>) };
  if (!LESSONS.some((l) => l.id === merged.selectedLessonId)) merged.selectedLessonId = base.selectedLessonId;
  if (!Array.isArray(merged.stickers)) merged.stickers = base.stickers;
  if (!Array.isArray(merged.completedSteps) || merged.completedSteps.length !== 3)
    merged.completedSteps = [false, false, false];
  merged.smartboardStage = clampStage(Number(merged.smartboardStage) || 1);
  merged.timerSecondsLeft = Number.isFinite(merged.timerSecondsLeft) ? merged.timerSecondsLeft : TIMER_SECONDS;
  return merged;
}
