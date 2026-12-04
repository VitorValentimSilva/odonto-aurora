"use client";

import { Pause, Play, Quote } from "lucide-react";
import { useState } from "react";

import { IconTile } from "@/components/icon-tile";
import { Stars } from "@/components/stars";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Testimonial } from "@/config/types";
import { cn } from "@/lib/utils";

type Props = {
  items: Testimonial[];

  /** Accessible name of the scrollable region (the section title). */
  label: string;

  starsLabel: string;
  pauseLabel: string;
  playLabel: string;
};

function TestimonialCard({
  t,
  starsLabel,
}: {
  t: Testimonial;
  starsLabel: string;
}) {
  return (
    <Card asChild className="flex h-full w-76 shrink-0 flex-col p-6 sm:w-88">
      <figure>
        <div className="flex items-center justify-between">
          <Stars rating={t.rating} labelTemplate={starsLabel} />

          <Quote
            className="size-7 text-accent-foreground/30"
            aria-hidden="true"
          />
        </div>

        <blockquote className="mt-4 flex-1 text-pretty text-foreground/85">
          “{t.quote}”
        </blockquote>

        <figcaption className="mt-5 flex items-center gap-3 border-t pt-4">
          <IconTile
            aria-hidden="true"
            tone="accent"
            size="base"
            shape="round"
            className="font-heading text-sm font-bold"
          >
            {t.name.charAt(0)}
          </IconTile>

          <span>
            <span className="block text-sm font-semibold">{t.name}</span>

            <span className="block text-xs text-muted-foreground">
              {t.detail}
            </span>
          </span>
        </figcaption>
      </figure>
    </Card>
  );
}

/**
 * Infinite CSS marquee. Pauses on hover/focus, has a pause button (WCAG 2.2.2)
 * and becomes a horizontally scrollable list when "reduce motion" is on.
 */
export function TestimonialsMarquee({
  items,
  label,
  starsLabel,
  pauseLabel,
  playLabel,
}: Props) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative">
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "group relative overflow-hidden rounded-3xl mask-[linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          "motion-reduce:overflow-x-auto motion-reduce:mask-none",
        )}
      >
        <ul
          className={cn(
            "flex w-max animate-marquee gap-6 [--marquee-duration:60s] group-focus-within:paused group-hover:paused",
            "motion-reduce:animate-none motion-reduce:px-4",
            paused && "paused",
          )}
        >
          {items.map((t) => (
            <li key={t.name}>
              <TestimonialCard t={t} starsLabel={starsLabel} />
            </li>
          ))}

          {/* * Copy for the seamless loop, hidden from screen readers */}
          {items.map((t) => (
            <li
              key={`${t.name}-copy`}
              aria-hidden="true"
              className="motion-reduce:hidden"
            >
              <TestimonialCard t={t} starsLabel={starsLabel} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex justify-center motion-reduce:hidden">
        <Button
          type="button"
          variant="outline"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="h-auto rounded-full bg-card px-4 py-2 text-foreground/80 shadow-soft hover:bg-secondary hover:text-foreground/80 has-[>svg]:px-4 dark:bg-card dark:hover:bg-secondary"
        >
          {paused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}

          {paused ? playLabel : pauseLabel}
        </Button>
      </div>
    </div>
  );
}
