"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, Layers, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * AboutEcosystemVisual
 *
 * Interactive scroll-linked 3D-perspective digital architecture visualization.
 * Connects Strategy/Blueprint layer -> Frontend Interface layer (with original AXY emblem)
 * -> Mobile/Delivery telemetry node via GSAP ScrollTrigger depth shifts and SVG paths.
 */
export const AboutEcosystemVisual: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const isMobile = window.matchMedia("(max-width: 639px)").matches;

    const ctx = gsap.context(() => {
      if (!isMobile) {
        gsap.fromTo(
          ".eco-scroll-layer-back",
          { y: 26, opacity: 0.72, scale: 0.97 },
          {
            y: -14,
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 85%",
              end: "bottom 25%",
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          ".eco-desktop-layer",
          { y: 14, clipPath: "inset(6% 0 6% 0 round 16px)" },
          {
            y: 0,
            clipPath: "inset(0% 0 0% 0 round 16px)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stage,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".eco-scroll-layer-front",
          { y: 24, opacity: 0.85 },
          {
            y: -20,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top 85%",
              end: "bottom 25%",
              scrub: 0.65,
            },
          }
        );
      } else {
        gsap.fromTo(
          ".eco-layer",
          { y: 12, opacity: 0.88 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stage,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        ".eco-draw-path",
        { strokeDashoffset: 360 },
        {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stage,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      className="eco-stage group"
      aria-label="Layered digital architecture connecting web interfaces, system structure, and brand identity"
    >
      <div className="eco-blueprint-grid" aria-hidden="true" />

      {/* Animated Architecture Signal Connections */}
      <svg
        className="eco-connectors"
        viewBox="0 0 560 420"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ecoFlowGrad" x1="65" y1="340" x2="495" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4169F5" />
            <stop offset="55%" stopColor="#9163F5" />
            <stop offset="100%" stopColor="#4169F5" />
          </linearGradient>
        </defs>

        <path
          d="M 75 340 C 180 390, 305 345, 360 280 C 415 215, 455 150, 492 98"
          stroke="rgba(65, 105, 245, 0.16)"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        />

        <path
          className="eco-draw-path"
          d="M 75 340 C 180 390, 305 345, 360 280 C 415 215, 455 150, 492 98"
          stroke="url(#ecoFlowGrad)"
          strokeWidth="2"
          strokeDasharray="360"
          strokeLinecap="round"
        />

        <circle cx="75" cy="340" r="9" fill="rgba(65, 105, 245, 0.14)" />
        <circle cx="75" cy="340" r="4" fill="#4169F5" />
        <circle cx="360" cy="280" r="8" fill="rgba(145, 99, 245, 0.18)" />
        <circle cx="360" cy="280" r="3.5" fill="#9163F5" />
        <circle cx="492" cy="98" r="9" fill="rgba(65, 105, 245, 0.14)" />
        <circle cx="492" cy="98" r="4" fill="#4169F5" />
      </svg>

      {/* Back Layer: System Blueprint & Code Architecture */}
      <div className="eco-layer eco-system-layer eco-scroll-layer-back">
        <div className="eco-win-head dark">
          <div className="eco-win-dots" aria-hidden="true">
            <span />
            <span />
            <span className="electric" />
          </div>
          <span className="eco-chip-mono">system.architecture</span>
        </div>

        <div className="eco-sys-body">
          <div className="eco-sys-row">
            <Cpu className="w-3.5 h-3.5 text-[#8eaaff]" />
            <span>Responsive Core</span>
          </div>
          <div className="eco-sys-bars">
            <span className="w-4/5" />
            <span className="w-3/5 violet" />
          </div>
        </div>
      </div>

      {/* Primary Center Layer: Brand & UI Experience Frame */}
      <div className="eco-layer eco-desktop-layer">
        <div className="eco-win-head light">
          <div className="eco-win-dots light" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="eco-win-url">
            <Globe className="w-3 h-3 text-[#4169F5]" />
            <span>digital-experience.axy</span>
          </div>
        </div>

        <div className="eco-desk-body">
          <div className="eco-desk-nav">
            <div className="eco-desk-brand">
              <div className="eco-brand-badge">
                <Image
                  src="/brand/axy-logo-mark.jpg"
                  alt="AXY Technologies"
                  width={20}
                  height={20}
                  className="rounded-full object-cover"
                />
              </div>
              <span className="eco-desk-brand-bar" />
            </div>
            <div className="eco-desk-links">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="eco-desk-hero">
            <div className="eco-desk-copy">
              <span className="eco-pill-tag">Connected System</span>
              <div className="eco-desk-title-bar" />
              <div className="eco-desk-sub-bar" />
              <div className="eco-desk-cta-pill">Launch Experience</div>
            </div>
            <div className="eco-desk-ui-block">
              <Layers className="w-4 h-4 text-[#4169F5]" />
              <span>UI / UX Stack</span>
            </div>
          </div>
        </div>
      </div>

      {/* Front Floating Layer: Mobile & Audience Endpoint */}
      <div className="eco-layer eco-mobile-layer eco-scroll-layer-front">
        <div className="eco-mob-bezel">
          <div className="eco-mob-notch" />
          <div className="eco-mob-screen">
            <div className="eco-mob-card-hero">
              <span className="eco-mob-kicker">Mobile Sync</span>
              <span className="eco-mob-line" />
              <span className="eco-mob-line short" />
            </div>
            <div className="eco-mob-node-row">
              <span className="eco-mob-pulse" />
              <span>Enquiry Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
