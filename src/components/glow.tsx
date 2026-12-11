import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

// * Soft radial blob used as a decorative background.
// * Position and size come from `className` (e.g. "-top-40 -right-40 size-144").
const glowVariants = cva("pointer-events-none absolute rounded-full", {
  variants: {
    tone: {
      cool: "[--glow:var(--glow-cool)]",
      warm: "[--glow:var(--glow-warm)]",
    },
    // * How far the color reaches before fading out.
    spread: {
      wide: "bg-[radial-gradient(circle,var(--glow),transparent_65%)]",
      tight: "bg-[radial-gradient(circle,var(--glow),transparent_70%)]",
    },
  },
  defaultVariants: {
    tone: "warm",
    spread: "tight",
  },
});

function Glow({
  tone,
  spread,
  className,
}: VariantProps<typeof glowVariants> & { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(glowVariants({ tone, spread }), className)}
    />
  );
}

/** Background of the page heroes: two glows and a hairline at the bottom. */
function HeroBackdrop({ large = false }: { large?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      {/* ? The mask fades only the glows; the divider stays fully visible */}
      <div className="absolute inset-0 mask-[linear-gradient(to_bottom,black_55%,transparent)]">
        <Glow
          tone="cool"
          spread="wide"
          className={cn("-top-40 -right-40", large ? "size-144" : "size-128")}
        />

        <Glow
          tone="warm"
          spread="wide"
          className={cn("top-1/3 -left-48", large ? "size-120" : "size-112")}
        />
      </div>

      {large && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-transparent via-primary/45 to-transparent" />
      )}
    </div>
  );
}

export { Glow, HeroBackdrop };
