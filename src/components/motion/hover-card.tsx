"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";

/** Card with a soft lift on hover and keyboard focus inside (disabled with "reduce motion"). */
export function HoverCard({
  children,
  onFocus,
  onBlur,
  ...props
}: HTMLMotionProps<"article">) {
  const [focused, setFocused] = useState(false);

  return (
    <m.article
      whileHover={{ y: -6 }}
      animate={{ y: focused ? -6 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      onFocus={(e) => {
        // * focus events bubble in React; only :focus-visible-like keyboard focus matters here
        if (e.target.matches(":focus-visible")) setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
        onBlur?.(e);
      }}
      {...props}
    >
      {children}
    </m.article>
  );
}
