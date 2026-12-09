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
 * Full-screen branded loading experience for AXY Technologies.
 * Renders the authentic original circular AXY emblem asset centred within a
 * Midnight Sapphire orbital aperture with Electric Blue and Violet Aura sweeps.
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
      }, 420);
    };

    if (document.readyState === "complete") {
      const frame = requestAnimationFrame(startDismiss);
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = prevBodyOverflow;
        if (unmountTimer) clearTimeout(unmountTimer);
      };
    }

    window.addEventListener("load", startDismiss, { once: true });
    const safetyFallback = setTimeout(startDismiss, 2100);

    return () => {
      window.removeEventListener("load", startDismiss);
      clearTimeout(safetyFallback);
      document.body.style.overflow = prevBodyOverflow;
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, [onReady]);

  if (!isVisible) return null;

  return (
    <div
      id="axy-branded-loader"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B1024] select-none transition-all duration-400 ease-out ${
        isFadingOut
          ? "opacity-0 pointer-events-none scale-[1.015]"
          : "opacity-100 pointer-events-auto"
      }`}
      aria-live="polite"
      aria-busy={!isFadingOut}
      aria-label="Loading AXY Technologies"
      role="status"
    >
      <div className="relative flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center w-[280px] sm:w-[350px] md:w-[400px] aspect-square">
          {/* Controlled Electric Blue & Violet Aura Radial Illumination */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none axy-radial-pulse"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(65, 105, 245, 0.34) 0%, rgba(145, 99, 245, 0.22) 38%, rgba(11, 16, 36, 0) 70%)",
            }}
            aria-hidden="true"
          />

          {/* Concentric Circular Technical Rings */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="axyCircularSweep"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#8DB0FF" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#4169F5" stopOpacity="0.92" />
                <stop offset="75%" stopColor="#9163F5" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#4169F5" stopOpacity="0" />
              </linearGradient>

              <filter
                id="axyRingGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle
              cx="250"
              cy="250"
              r="234"
              stroke="rgba(145, 99, 245, 0.14)"
              strokeWidth="1"
              strokeDasharray="2 12"
            />

            <circle
              cx="250"
              cy="250"
              r="204"
              stroke="rgba(221, 214, 255, 0.08)"
              strokeWidth="1"
            />

            <circle
              cx="250"
              cy="250"
              r="204"
              stroke="url(#axyCircularSweep)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="205 1100"
              className="axy-orbit-spin"
              filter="url(#axyRingGlow)"
            />

            <circle
              cx="250"
              cy="250"
              r="172"
              stroke="rgba(65, 105, 245, 0.28)"
              strokeWidth="1.2"
              strokeDasharray="4 8"
              className="axy-orbit-reverse"
            />
          </svg>

          {/* Original Uploaded Circular AXY Brand Emblem */}
          <div className="relative z-10 flex items-center justify-center axy-emblem-in">
            <div className="relative w-[132px] h-[132px] sm:w-[154px] sm:h-[154px] rounded-full overflow-hidden ring-2 ring-[#4169F5]/65 shadow-[0_0_52px_rgba(65,105,245,0.48),0_0_24px_rgba(145,99,245,0.3)] bg-white">
              <Image
                src="/brand/axy-logo-mark.jpg"
                alt="AXY Technologies"
                fill
                sizes="160px"
                priority
                className="object-cover scale-[1.03] select-none pointer-events-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-2 font-mono text-[10px] tracking-[0.26em] uppercase text-[#B8C6EE] opacity-85">
          Your Vision. Built Digitally.
        </p>
      </div>
    </div>
  );
}
