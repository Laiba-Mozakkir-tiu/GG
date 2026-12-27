import { motion } from "motion/react";
import { useRef, useState, type MouseEvent } from "react";
import { useGG } from "@/components/gg/GGProvider";
import { SparkleBurst } from "@/components/gg/Sparkles";
import { ToyButton } from "@/components/gg/ToyButton";
import { HillsBackdrop, StickerArt } from "@/components/gg/illustrations";
import { STICKER_TRAY, placeSticker, type StickerType } from "@/lib/gg-state";
import { cn } from "@/lib/utils";

export function StageSquadBoard() {
  const { state, update } = useGG();
  const [selected, setSelected] = useState<StickerType>("calm-cloud");
  const [lastId, setLastId] = useState<string | null>(null);
  const counter = useRef(0);

  const drop = (x: number, y: number) => {
    counter.current += 1;
    const id = `st-${Date.now()}-${counter.current}`;
    const rotation = Math.round(Math.random() * 24 - 12);
    update((p) => placeSticker(p, selected, x, y, id, rotation));
    setLastId(id);
  };

  const onCanvasClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    drop(((e.clientX - rect.left) / rect.width) * 100, ((e.clientY - rect.top) / rect.height) * 100);
  };

  const quickDrop = () => drop(22 + Math.random() * 56, 18 + Math.random() * 50);

  return (
    <section className="relative flex min-h-0 flex-1 flex-col" aria-label="Class Squad Board">
      <HillsBackdrop tree />

      <div className="relative z-10 px-4 pt-20 text-center sm:pt-5">
        <h1 className="mx-auto inline-block max-w-[60vw] rounded-[28px] bg-card/85 px-6 py-2 text-xl text-balance shadow-toy sm:text-3xl lg:max-w-3xl">
          GG — Good Game, Squad! <span className="text-sprout-deep">Staying chill is how we level up.</span>
        </h1>
      </div>

      {/* sticker canvas */}
      <div
        className="relative z-10 min-h-0 flex-1 cursor-copy"
        onClick={onCanvasClick}
        role="application"
        aria-label="Squad Board canvas — tap anywhere to place the selected sticker"
        data-testid="squad-canvas"
      >
        {state.stickers.map((s) => {
          const family = s.type === "family-leaf";
          return (
            <motion.div
              key={s.id}
              data-testid={`sticker-${s.type}`}
              initial={s.id === lastId ? { scale: 0, rotate: s.rotation - 40 } : false}
              animate={{ scale: 1, rotate: s.rotation }}
              transition={{ type: "spring", stiffness: 380, damping: 11 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <div className={cn("relative", family && "animate-breathe [animation-duration:2.6s]")}>
                {family && (
                  <span aria-hidden className="absolute inset-[-30%] rounded-full bg-sunny/60 blur-xl" />
                )}
                <StickerArt type={s.type} className={cn("die-cut relative", family ? "size-[clamp(4.5rem,13vh,7.5rem)]" : "size-[clamp(3.5rem,10vh,6rem)]")} />
                {family && (
                  <span className="absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-full border-2 border-sprout-deep bg-card px-3 py-0.5 font-display text-sm font-semibold whitespace-nowrap">
                    🏡 Family Leaf
                  </span>
                )}
                {s.id === lastId && <SparkleBurst burstKey={1} spread={90} count={10} />}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* sticker tray */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 px-3 pt-2 pb-4 sm:gap-4">
        <div className="flex items-center gap-2 rounded-[28px] border-[3px] border-charcoal/15 bg-card/90 p-2 shadow-toy-lg sm:gap-3" role="radiogroup" aria-label="Sticker tray">
          {STICKER_TRAY.map((s) => (
            <button
              key={s.type}
              type="button"
              role="radio"
              aria-checked={selected === s.type}
              aria-label={s.label}
              onClick={() => setSelected(s.type)}
              className={cn(
                "flex min-h-20 min-w-20 flex-col items-center justify-center gap-0.5 rounded-3xl border-[3px] px-2 py-1 transition-transform active:scale-95",
                selected === s.type ? "-translate-y-1.5 border-sprout-deep bg-sprout-soft" : "border-transparent hover:bg-secondary",
              )}
            >
              <StickerArt type={s.type} className="die-cut size-12 sm:size-14" />
              <span className="hidden font-display text-sm font-semibold sm:block">{s.label}</span>
            </button>
          ))}
        </div>
        <ToyButton tone="sunny" size="lg" onClick={quickDrop}>
          Quick Drop Sticker
        </ToyButton>
      </div>
    </section>
  );
}
