"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";

let hasPlayedInitialLoader = false;

interface BrandedPageLoaderProps {
  onReady?: () => void;
}

/**
 * BrandedPageLoader
 *
 * Brief, refined initial entrance screen for AXY Technologies.
 * Displays the original circular AXY emblem within a Midnight Sapphire field,
 * illuminated by a controlled Electric Blue and Violet Aura light sweep,
 * before dissolving cleanly into the Hero section.
 */
export function BrandedPageLoader({ onReady }: BrandedPageLoaderProps) {
  const [isVisible, setIsVisible] = useState(() => !hasPlayedInitialLoader);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const readyNotifiedRef = useRef(false);

  useEffect(() => {
    const notifyReady = () => {
      if (!readyNotifiedRef.current) {
        readyNotifiedRef.current = true;
        onReady?.();
      }
    };

    if (hasPlayedInitialLoader) {
      const frame = requestAnimationFrame(() => {
        setIsVisible(false);
        notifyReady();
      });
      return () => cancelAnimationFrame(frame);
    }

    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let unmountTimer: ReturnType<typeof setTimeout> | null = null;
    let minShowTimer: ReturnType<typeof setTimeout> | null = null;
    let dismissed = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const startDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      hasPlayedInitialLoader = true;

      if (prefersReducedMotion) {
        document.body.style.overflow = prevBodyOverflow;
        setIsVisible(false);
        notifyReady();
        return;
      }

      setIsFadingOut(true);
      unmountTimer = setTimeout(() => {
        document.body.style.overflow = prevBodyOverflow;
        setIsVisible(false);
        notifyReady();
      }, 480);
    };

    if (document.readyState === "complete") {
      if (prefersReducedMotion) {
        const frame = requestAnimationFrame(startDismiss);
        return () => {
          cancelAnimationFrame(frame);
          document.body.style.overflow = prevBodyOverflow;
        };
      }
      // Brief non-blocking beat so the entrance light sweep resolves smoothly into the Hero
      minShowTimer = setTimeout(startDismiss, 240);
      return () => {
        if (minShowTimer) clearTimeout(minShowTimer);
        document.body.style.overflow = prevBodyOverflow;
        if (unmountTimer) clearTimeout(unmountTimer);
      };
    }

    window.addEventListener("load", startDismiss, { once: true });
    const safetyFallback = setTimeout(startDismiss, 1900);

    return () => {
      window.removeEventListener("load", startDismiss);
      clearTimeout(safetyFallback);
      if (minShowTimer) clearTimeout(minShowTimer);
      document.body.style.overflow = prevBodyOverflow;
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, [onReady]);

  if (!isVisible) return null;

  return (
    <div
      id="axy-branded-loader"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B1024] select-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isFadingOut
          ? "opacity-0 pointer-events-none scale-[1.012]"
          : "opacity-100 pointer-events-auto scale-100"
      }`}
      aria-live="polite"
      aria-busy={!isFadingOut}
      aria-label="Loading AXY Technologies"
      role="status"
    >
      {/* Subtle Midnight Sapphire & Violet Backdrop Wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(65, 105, 245, 0.16) 0%, rgba(145, 99, 245, 0.1) 42%, rgba(11, 16, 36, 0) 76%)",
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center w-[240px] sm:w-[300px] aspect-square">
          {/* Controlled Radial Halo */}
          <div
            className="absolute inset-4 rounded-full pointer-events-none axy-radial-pulse"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(65, 105, 245, 0.28) 0%, rgba(145, 99, 245, 0.16) 44%, rgba(11, 16, 36, 0) 72%)",
            }}
            aria-hidden="true"
          />

          {/* Precision Geometric Framing Rings */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            viewBox="0 0 400 400"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="axyLoaderArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8DB0FF" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#4169F5" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#9163F5" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle
              cx="200"
              cy="200"
              r="164"
              stroke="rgba(145, 99, 245, 0.16)"
              strokeWidth="1"
              strokeDasharray="3 10"
            />
            <circle
              cx="200"
              cy="200"
              r="134"
              stroke="rgba(221, 214, 255, 0.1)"
              strokeWidth="1"
            />
            <circle
              cx="200"
              cy="200"
              r="134"
              stroke="url(#axyLoaderArcGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray="130 720"
              className="axy-orbit-gentle"
            />
          </svg>

          {/* Original Circular AXY Emblem + Controlled Electric-Blue / Violet Light Sweep */}
          <div className="relative z-10 flex items-center justify-center axy-emblem-in">
            <div className="relative w-[124px] h-[124px] sm:w-[144px] sm:h-[144px] rounded-full overflow-hidden ring-2 ring-[#4169F5]/65 shadow-[0_0_46px_rgba(65,105,245,0.42),0_0_22px_rgba(145,99,245,0.26)] bg-white">
              <Image
                src="/brand/axy-logo-mark.jpg"
                alt="AXY Technologies"
                fill
                sizes="150px"
                priority
                className="object-cover scale-[1.03] select-none pointer-events-none"
              />
              <span className="axy-loader-light-sweep" aria-hidden="true" />
            </div>
          </div>
        </div>

        <p className="mt-1 font-mono text-[10px] tracking-[0.26em] uppercase text-[#B8C6EE] opacity-85">
          Your Vision. Built Digitally.
        </p>
      </div>
    </div>
  );
}
