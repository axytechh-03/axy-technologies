"use client";

import { useState, useEffect } from "react";

/**
 * Hydration-safe prefers-reduced-motion hook.
 * Always returns false on SSR and initial hydration pass so server and client
 * trees match identically, then syncs on first animation frame cleanly.
 */
export function useSafeReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    const frame = requestAnimationFrame(update);
    mq.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", update);
    };
  }, []);

  return reduced;
}
