import type { Variants } from "framer-motion";

/**
 * Shared motion language for NUGLAB.
 * Refined, restrained easing — nothing bouncy, nothing decorative.
 */

/** Signature ease-out curve used across the site. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Standard fade-up entrance for scroll-triggered reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

/** Parent container that staggers its children's `show` state. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

/** Opacity-only entrance — for metadata that should appear without movement. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE },
  },
};

/** Horizontal slide-in (editorial list rows). `x` is the starting offset. */
export const slideIn = (x = -28): Variants => ({
  hidden: { opacity: 0, x },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE },
  },
});

/** Masked line reveal: inner element slides up from below a clipped line. */
export const lineReveal: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.75, ease: EASE },
  },
};

/** Page transition timing (350–500ms per the motion spec). */
export const pageTransition = {
  duration: 0.45,
  ease: EASE,
} as const;
