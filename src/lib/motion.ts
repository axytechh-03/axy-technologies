import type { Transition, Variants } from "framer-motion";

/**
 * AXY Technologies Motion Design System Tokens
 * Consistent timing tiers and cubic-bezier easing across typography reveals,
 * masked media transitions, scroll-linked stages, and interactive states.
 */
export const AXY_EASE = [0.16, 1, 0.3, 1] as const;
export const AXY_EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const AXY_DURATION = {
  micro: 0.24,
  button: 0.28,
  textReveal: 0.68,
  imageReveal: 0.85,
  section: 0.78,
  complex: 1.05,
} as const;

export const AXY_SPRING: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 32,
};

export const AXY_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: AXY_DURATION.section,
      delay,
      ease: AXY_EASE,
    },
  }),
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

export const cardRevealVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.54,
      delay: index * 0.06,
      ease: AXY_EASE,
    },
  }),
};
