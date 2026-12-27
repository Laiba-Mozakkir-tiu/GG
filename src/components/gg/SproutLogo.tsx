import { cn } from "@/lib/utils";

/** The GG three-leaf sprout mark. */
export function SproutLogo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} role="img" aria-label={title ?? "GG sprout"}>
      <path d="M32 58V32" stroke="var(--sprout-deep)" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M32 33C32 20 25 12 32 5c7 7 0 15 0 28z" fill="var(--sprout)" />
      <path d="M30 40C20 40 9 35 7 24c12-2 22 4 23 16z" fill="var(--sprout)" />
      <path d="M34 40c10 0 21-5 23-16-12-2-22 4-23 16z" fill="var(--sprout)" opacity="0.78" />
      <path d="M32 30V14M27 37c-5-3-10-6-15-9M37 37c5-3 10-6 15-9" stroke="var(--pure)" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Wordmark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <SproutLogo className={compact ? "size-8" : "size-10"} />
      <span className="font-display text-xl font-semibold leading-none text-charcoal">
        GG <span className="text-sprout-deep">•</span> Grow Good
      </span>
    </span>
  );
}
