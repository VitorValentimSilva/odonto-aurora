import { CalendarClock, Check, Star } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { IconTile } from "@/components/icon-tile";
import { Illustration } from "@/components/illustrations";
import { Badge } from "@/components/ui/badge";
import { getSite } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Hero visual composition made only of SVG, gradients and cards.
 * If `site.hero.image` is set, the photo replaces the illustration.
 */
export async function HeroVisual() {
  const site = await getSite();
  const { visual, image } = site.hero;

  return (
    <div className="relative mx-auto aspect-[4/4.2] w-full max-w-120 sm:aspect-square lg:max-w-none">
      {/* * Halo */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--glow-warm),transparent_60%),radial-gradient(circle_at_70%_70%,var(--glow-cool),transparent_60%)] blur-2xl"
      />

      {/* * Main card */}
      <div className="absolute inset-[8%] overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary to-primary-deep shadow-lift">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="size-full object-cover"
          />
        ) : (
          <Illustration name={visual.illustration} />
        )}
      </div>

      {/* * Card: treatment plan */}
      <FloatingCard className="top-[3%] left-0 max-w-[60%] animate-float px-3 py-2.5 sm:max-w-60 sm:p-4">
        <p className="text-xs font-medium text-muted-foreground">
          {visual.cardTitle}
        </p>

        <p className="mt-0.5 font-heading text-sm font-bold sm:text-base">
          {visual.cardSubtitle}
        </p>

        <ul className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
          {visual.chips.map((chip) => (
            <Badge
              asChild
              key={chip}
              variant="secondary"
              className="text-[0.7rem] font-semibold"
            >
              <li>
                <Check className="size-3" aria-hidden="true" />

                {chip}
              </li>
            </Badge>
          ))}
        </ul>
      </FloatingCard>

      {/* * Card: rating */}
      <FloatingCard className="right-0 bottom-[20%] flex animate-float-slow items-center gap-2.5 p-2.5 pr-3.5 [animation-delay:-3s] sm:bottom-[16%] sm:gap-3 sm:p-3 sm:pr-4">
        <IconTile tone="accent" className="size-9 rounded-xl sm:size-10">
          <Star className="size-5 fill-current" aria-hidden="true" />
        </IconTile>

        <span>
          <span className="block font-heading text-lg leading-none font-extrabold">
            {visual.ratingValue}
          </span>

          <span className="text-xs text-muted-foreground">
            {visual.ratingLabel}
          </span>
        </span>
      </FloatingCard>

      {/* * Card: next appointment */}
      <FloatingCard className="bottom-[1%] left-0 flex animate-float items-center gap-2.5 p-2.5 pr-3.5 [animation-delay:-1.5s] sm:left-[6%] sm:gap-3 sm:p-3 sm:pr-4">
        <IconTile className="size-9 rounded-xl sm:size-10">
          <CalendarClock className="size-5" aria-hidden="true" />
        </IconTile>

        <span>
          <span className="block text-xs text-muted-foreground">
            {visual.nextSlotLabel}
          </span>

          <span className="block text-sm font-bold">
            {visual.nextSlotValue}
          </span>
        </span>
      </FloatingCard>
    </div>
  );
}

/** Glass card floating over the hero illustration. */
function FloatingCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute rounded-2xl border border-glass-border bg-card/95 shadow-lift backdrop-blur",
        className,
      )}
    >
      {children}
    </div>
  );
}
