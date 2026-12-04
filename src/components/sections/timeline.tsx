"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";

import { iconTileVariants } from "@/components/icon-tile";
import { easeOut, revealViewport } from "@/components/motion/presets";
import { useSite } from "@/components/site-provider";
import { Card } from "@/components/ui/card";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

/**
 * Timeline whose line "fills" as the page scrolls.
 * Vertical on mobile/tablet and horizontal (4 columns) on desktop.
 */
export function Timeline() {
  const { steps } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <div ref={ref} className="relative mx-auto mt-14 max-w-2xl lg:max-w-none">
      {/* * Vertical track (below lg) */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-6 w-0.5 rounded-full bg-border lg:hidden"
      />

      <m.div
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute top-2 bottom-2 left-6 w-0.5 origin-top rounded-full bg-linear-to-b from-primary to-warm lg:hidden"
      />

      {/* * Horizontal track (lg and up) */}
      <div
        aria-hidden="true"
        className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-border lg:block"
      />

      <m.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 origin-left rounded-full bg-linear-to-r from-primary to-warm lg:block"
      />

      <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
        {steps.items.map((step, i) => {
          const Icon = getIcon(step.icon);
          const number = String(i + 1).padStart(2, "0");

          return (
            <li
              key={step.title}
              className="relative grid grid-cols-[3rem_1fr] gap-5 lg:flex lg:flex-col lg:items-center lg:gap-6"
            >
              <m.span
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={revealViewport}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: i * 0.08,
                }}
                className={cn(
                  iconTileVariants({ tone: "primary" }),
                  "relative z-10 border-4 border-background shadow-soft",
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </m.span>

              <m.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{
                  duration: 0.55,
                  ease: easeOut,
                  delay: i * 0.08,
                }}
                className="h-full w-full"
              >
                <Card className="relative h-full overflow-hidden p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 right-4 font-heading text-6xl font-extrabold text-primary/[0.07] select-none"
                  >
                    {number}
                  </span>

                  <p className="relative text-xs font-semibold tracking-wide text-primary uppercase">
                    {steps.stepLabel} {number}
                  </p>

                  <h3 className="relative mt-1 text-lg font-bold sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="relative mt-2 text-muted-foreground">
                    {step.description}
                  </p>
                </Card>
              </m.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
