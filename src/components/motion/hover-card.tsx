"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";

/** Card with a soft lift on hover/focus (disabled with "reduce motion"). */
export function HoverCard({ children, ...props }: HTMLMotionProps<"article">) {
  return (
    <m.article
      whileHover={{ y: -6 }}
      whileFocus={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      {...props}
    >
      {children}
    </m.article>
  );
}
