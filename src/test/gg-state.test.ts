import { describe, expect, it } from "vitest";
import {
  approveAndSend,
  captureVoiceSummary,
  createDefaultState,
  goToStage,
  isValidClassCode,
  markQuestPlayed,
  markToughDay,
  parentUpdate,
  tickTimer,
} from "@/lib/gg-state";

describe("class code", () => {
  it("accepts GG-1B24 in any letter case and rejects other codes", () => {
    expect(isValidClassCode("GG-1B24")).toBe(true);
    expect(isValidClassCode(" gg-1b24 ")).toBe(true);
    expect(isValidClassCode("GG-1B25")).toBe(false);
    expect(isValidClassCode("")).toBe(false);
  });
});

describe("floor play timer", () => {
  it("starts at 10:00 and counts down only during floor play", () => {
    const idle = createDefaultState();
    expect(idle.timerSecondsLeft).toBe(600);
    expect(tickTimer(idle).timerSecondsLeft).toBe(600);
    expect(tickTimer(goToStage(idle, 3)).timerSecondsLeft).toBe(599);
  });

  it("pauses while the Quick Calm Reset is active", () => {
    const calm = { ...goToStage(createDefaultState(), 3), isCalmResetActive: true };
    expect(tickTimer(calm).timerSecondsLeft).toBe(600);
  });
});

describe("weekend quest", () => {
  it("adds exactly one Family Leaf to the Squad Board when the family played", () => {
    const once = markQuestPlayed(createDefaultState());
    const twice = markQuestPlayed(once);
    expect(once.questStatus).toBe("played");
    expect(twice.stickers.filter((s) => s.type === "family-leaf")).toHaveLength(1);
  });

  it("a tough day adds no leaf", () => {
    const s = markToughDay(createDefaultState());
    expect(s.questStatus).toBe("tough-day");
    expect(s.stickers.some((x) => x.type === "family-leaf")).toBe(false);
  });
});

describe("parent update", () => {
  it("defaults to the Shared Blocks lesson before anything is sent", () => {
    expect(parentUpdate(createDefaultState()).lesson.title).toBe("Shared Blocks & Handling a Loss");
  });

  it("shows the teacher's edited note for Aarav and never another child's name", () => {
    let s = captureVoiceSummary(createDefaultState());
    s = { ...s, privateNotes: { ...s.privateNotes, aarav: "Aarav rebuilt his tower calmly." } };
    const seen = parentUpdate(approveAndSend(s));
    expect(seen.privateNote).toBe("Aarav rebuilt his tower calmly.");
    expect(`${seen.summary} ${seen.privateNote}`).not.toContain("Anaya");
  });
});
