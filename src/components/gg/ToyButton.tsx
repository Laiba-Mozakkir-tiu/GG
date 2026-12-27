import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Tactile 3D button: a thick darker bottom edge that presses down on tap. */
export const toyButton = cva(
  "inline-flex select-none items-center justify-center gap-2 border-2 border-b-4 text-center font-display font-semibold text-charcoal transition-[transform,filter] duration-100 hover:brightness-105 active:mb-0.5 active:translate-y-1 active:border-b-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      tone: {
        sprout: "border-sprout-deep bg-sprout",
        sunny: "border-sunny-deep bg-sunny",
        sky: "border-sky-deep bg-sky",
        coral: "border-coral-deep bg-coral",
        lavender: "border-lavender-deep bg-lavender",
        cream: "border-input bg-card",
        ghost: "border-transparent bg-transparent hover:bg-secondary",
      },
      size: {
        sm: "min-h-10 rounded-2xl px-4 text-sm",
        md: "min-h-12 rounded-2xl px-5 text-base",
        lg: "min-h-16 rounded-3xl px-7 text-xl",
        xl: "min-h-20 rounded-[28px] px-8 text-2xl",
      },
    },
    defaultVariants: { tone: "sprout", size: "md" },
  },
);

export type ToyButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof toyButton>;

export const ToyButton = forwardRef<HTMLButtonElement, ToyButtonProps>(function ToyButton(
  { className, tone, size, type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} className={cn(toyButton({ tone, size }), className)} {...props} />;
});
