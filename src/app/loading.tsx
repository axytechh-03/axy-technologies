import React from "react";
import Image from "next/image";

/**
 * Root Route Loading Fallback (Next.js Suspense)
 *
 * Provides an instantaneous circular emblem loading screen during Next.js route transitions
 * and server streaming. Reuses the exact original AXY emblem asset.
 */
export default function RootLoading() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080D1B] select-none"
      role="status"
      aria-live="polite"
      aria-label="Loading AXY Technologies"
    >
      <div className="relative flex items-center justify-center w-[300px] sm:w-[390px] md:w-[440px] aspect-square">
        {/* Subtle Cobalt Radial Illumination */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none axy-radial-pulse"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(53, 99, 245, 0.24) 0%, rgba(110, 154, 255, 0.08) 42%, rgba(8, 13, 27, 0) 70%)",
          }}
          aria-hidden="true"
        />

        {/* Concentric Circular Graphics */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="axyCircularSweepRoot"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8db0ff" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#3563f5" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#2258ee" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3563f5" stopOpacity="0" />
            </linearGradient>
            <filter
              id="axyRingGlowRoot"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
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
            stroke="rgba(110, 154, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="2 14"
          />

          <circle
            cx="250"
            cy="250"
            r="206"
            stroke="rgba(255, 255, 255, 0.07)"
            strokeWidth="1"
          />

          <circle
            cx="250"
            cy="250"
            r="206"
            stroke="url(#axyCircularSweepRoot)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="190 1100"
            className="axy-orbit-spin"
            filter="url(#axyRingGlowRoot)"
          />

          <circle
            cx="250"
            cy="250"
            r="174"
            stroke="rgba(53, 99, 245, 0.2)"
            strokeWidth="1.2"
            strokeDasharray="4 8"
            className="axy-orbit-reverse"
          />

          <line
            x1="250"
            y1="40"
            x2="250"
            y2="48"
            stroke="rgba(141, 176, 255, 0.65)"
            strokeWidth="1.5"
          />
          <line
            x1="460"
            y1="250"
            x2="452"
            y2="250"
            stroke="rgba(53, 99, 245, 0.5)"
            strokeWidth="1.5"
          />
          <line
            x1="250"
            y1="460"
            x2="250"
            y2="452"
            stroke="rgba(53, 99, 245, 0.5)"
            strokeWidth="1.5"
          />
          <line
            x1="40"
            y1="250"
            x2="48"
            y2="250"
            stroke="rgba(53, 99, 245, 0.5)"
            strokeWidth="1.5"
          />

          <circle
            cx="250"
            cy="250"
            r="142"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </svg>

        {/* Center Emblem */}
        <div className="relative z-10 flex items-center justify-center axy-emblem-in">
          <Image
            src="/images/axy-emblem.png"
            alt="AXY Technologies"
            width={679}
            height={211}
            priority
            className="w-[170px] sm:w-[215px] md:w-[245px] h-auto object-contain select-none pointer-events-none drop-shadow-[0_8px_28px_rgba(53,99,245,0.42)]"
          />
        </div>
      </div>
    </div>
  );
}
