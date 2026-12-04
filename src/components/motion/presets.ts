// * Motion settings shared by the scroll animations.

/** Smooth ease-out curve used by every reveal. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

/** Reveal once, a little before the element is fully in view. */
export const revealViewport = {
  once: true,
  margin: "0px 0px -80px 0px",
} as const;
