"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AXY_DURATION, AXY_EASE_EDITORIAL } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface KineticLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Clips and translates a headline line smoothly from beneath its mask boundary.
 * Uses a consistent DOM tree and unshifted outer container ref to prevent
 * hydration mismatches or offset-box observer misses.
 */
export const KineticLine: React.FC<KineticLineProps> = ({
  children,
  delay = 0,
  className = "",
  immediate = false,
}) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const isInView = useInView(wrapRef, { once: true, amount: 0.05 });
  const shouldShow = prefersReducedMotion || immediate || isInView;

  return (
    <span
      ref={wrapRef}
      className={`block overflow-hidden py-[0.05em] -my-[0.05em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: "95%", opacity: 0 }}
        animate={shouldShow ? { y: "0%", opacity: 1 } : { y: "95%", opacity: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : AXY_DURATION.textReveal,
          delay: prefersReducedMotion ? 0 : delay,
          ease: AXY_EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
};

interface RevealMaskProps {
  children: React.ReactNode;
  variant?: "vertical" | "horizontal" | "scale";
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial mask reveal container for screenshots, previews, and layered interface frames.
 */
export const RevealMask: React.FC<RevealMaskProps> = ({
  children,
  variant = "vertical",
  delay = 0,
  className = "",
  immediate = false,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const isInView = useInView(wrapRef, { once: true, amount: 0.05 });
  const shouldShow = prefersReducedMotion || immediate || isInView;

  const initialState =
    variant === "horizontal"
      ? { clipPath: "inset(0 100% 0 0)", opacity: 0.4, scale: 1.02 }
      : variant === "scale"
      ? { clipPath: "inset(8% 4% 8% 4% round 14px)", opacity: 0.25, scale: 1.06 }
      : { clipPath: "inset(16% 0 0 0)", opacity: 0.25, y: 14 };

  const targetState =
    variant === "vertical"
      ? { clipPath: "inset(0% 0 0 0)", opacity: 1, y: 0 }
      : { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1, scale: 1 };

  return (
    <motion.div
      ref={wrapRef}
      className={className}
      initial={initialState}
      animate={shouldShow ? targetState : initialState}
      transition={{
        duration: prefersReducedMotion ? 0 : AXY_DURATION.imageReveal,
        delay: prefersReducedMotion ? 0 : delay,
        ease: AXY_EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
};
