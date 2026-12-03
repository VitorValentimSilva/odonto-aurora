"use client";

import type { HTMLMotionProps } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";

// ? Older browsers without :focus-visible throw on `matches`;
// ? treat that as no keyboard focus.
function isFocusVisible(el: Element) {
  try {
    return el.matches(":focus-visible");
  } catch {
    return false;
  }
}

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
        // * Focus events bubble in React:
        // * lift only for keyboard focus (:focus-visible),
        // * and drop the lift when focus moves to a child by mouse.
        setFocused(isFocusVisible(e.target));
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
