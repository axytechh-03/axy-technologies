"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Code2, TrendingUp, Search, Sparkles } from "lucide-react";
import { HeroScene3D } from "@/components/visuals/HeroScene3D";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

interface Pathway {
  id: string;
  d: string;
  hubX: number;
  hubY: number;
  endX: number;
  endY: number;
  delay: string;
}

interface StageGeometry {
  width: number;
  height: number;
  paths: Pathway[];
}

export const HeroVisual: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Array<HTMLDivElement | null>>([null, null, null, null]);
  const pointerRef = useRef({ x: 0, y: 0 });
  const prefersReducedMotion = useSafeReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [stageGeom, setStageGeom] = useState<StageGeometry>({
    width: 540,
    height: 460,
    paths: [],
  });

  const computePathways = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const width = wrap.clientWidth || 540;
    const height = wrap.clientHeight || 460;
    const cx = width / 2;
    const cy = height / 2;
    const coreAnchorRadius = Math.min(width, height) * 0.145;

    const computed: Pathway[] = [];
    tagRefs.current.forEach((tag, idx) => {
      if (!tag) return;
      const tx = tag.offsetLeft + tag.offsetWidth / 2;
      const ty = tag.offsetTop + tag.offsetHeight / 2;
      const dx = tx - cx;
      const dy = ty - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;

      // Start on outer lattice perimeter, terminate neatly inside the capability card edge
      const hubX = cx + ux * coreAnchorRadius;
      const hubY = cy + uy * coreAnchorRadius;
      const endX = tx - ux * Math.min(tag.offsetWidth * 0.3, 30);
      const endY = ty - uy * Math.min(tag.offsetHeight * 0.24, 10);

      // Gentle outward organic curve symmetric around the horizontal axis
      const midX = (hubX + endX) / 2;
      const midY = (hubY + endY) / 2;
      const bow = (idx === 0 || idx === 3 ? -1 : 1) * Math.min(width * 0.045, 22);
      const ctrlX = midX - uy * bow;
      const ctrlY = midY + ux * bow;

      computed.push({
        id: `sig-${idx}`,
        d: `M ${hubX.toFixed(1)} ${hubY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`,
        hubX,
        hubY,
        endX,
        endY,
        delay: `${(idx * 1.15).toFixed(2)}s`,
      });
    });

    setStageGeom({ width, height, paths: computed });
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const raf = requestAnimationFrame(computePathways);
    const ro = new ResizeObserver(() => computePathways());
    ro.observe(wrap);
    tagRefs.current.forEach((t) => {
      if (t) ro.observe(t);
    });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [computePathways]);

  const updatePointerFromClient = useCallback(
    (clientX: number, clientY: number) => {
      if (prefersReducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const normX = (clientX - rect.left) / rect.width - 0.5;
      const normY = (clientY - rect.top) / rect.height - 0.5;

      pointerRef.current = { x: normX * 2, y: normY * 2 };
      setTilt({
        rotateX: -normY * 12,
        rotateY: normX * 12,
      });
    },
    [prefersReducedMotion]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      updatePointerFromClient(e.clientX, e.clientY);
    },
    [updatePointerFromClient]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const t = e.touches[0];
      if (t) updatePointerFromClient(t.clientX, t.clientY);
    },
    [updatePointerFromClient]
  );

  const resetPointer = useCallback(() => {
    pointerRef.current = { x: 0, y: 0 };
    setTilt({ rotateX: 0, rotateY: 0 });
  }, []);

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseLeave={resetPointer}
      onTouchEnd={resetPointer}
      className="visual-stage select-none"
      aria-label="AXY Technologies Connected 3D Digital Core Ecosystem"
    >
      {/* Adaptive Three.js 3D Digital Core Scene */}
      <HeroScene3D pointerRef={pointerRef} />

      {/* Controlled Ambient Electric Blue + Violet Aura Illumination */}
      <div className="visual-glow" aria-hidden="true" />

      {/* Concentric Orbital Layer behind 3D Digital Core */}
      <div className="hero-orbit-layer" aria-hidden="true">
        <div className="orbit" />
        <div className="orbit two" />
      </div>

      {/* Perspective Overlay: Signal Pathways & Connected Capability Indicators */}
      <motion.div
        ref={wrapRef}
        className="hero-perspective-wrap"
        animate={
          prefersReducedMotion
            ? { rotateX: 0, rotateY: 0 }
            : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 22,
          mass: 0.75,
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Dynamic Signal Pathways Linking the 3D Digital Core to the 4 Capabilities */}
        {stageGeom.paths.length > 0 && (
          <svg
            className="core-signal-overlay"
            viewBox={`0 0 ${stageGeom.width} ${stageGeom.height}`}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="coreSignalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8fb4ff" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#6186ff" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#a27cff" stopOpacity="0.92" />
              </linearGradient>
            </defs>

            {stageGeom.paths.map((p) => (
              <g key={p.id}>
                <path d={p.d} className="core-signal-base" />
                {!prefersReducedMotion && (
                  <path
                    d={p.d}
                    className="core-signal-pulse"
                    pathLength={100}
                    style={{ animationDelay: p.delay }}
                  />
                )}
                <circle cx={p.hubX} cy={p.hubY} r="2.2" className="core-signal-node" />
              </g>
            ))}
          </svg>
        )}

        {/* Holographic Embedded AXY Identity inside the 3D Digital Core */}
        <motion.div
          className="digital-core-axy"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  scale: 1,
                  rotateY: [-4, 4, -4],
                  rotateX: [2, -2, 2],
                }
          }
          transition={{
            opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            rotateY: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <span className="core-axy-extrude" aria-hidden="true">
            AXY
          </span>
          <span className="core-axy-face">AXY</span>
          {!prefersReducedMotion && (
            <span className="core-axy-sweep" aria-hidden="true">
              AXY
            </span>
          )}
        </motion.div>

        <motion.div
          ref={(el) => {
            tagRefs.current[0] = el;
          }}
          className="float-tag tag-one"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
        >
          <span className="tag-icon" aria-hidden="true">
            <Code2 className="w-3.5 h-3.5" />
          </span>
          <span>
            <b>BUILD</b>Web experiences
          </span>
        </motion.div>

        <motion.div
          ref={(el) => {
            tagRefs.current[1] = el;
          }}
          className="float-tag tag-two"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
        >
          <span className="tag-icon" aria-hidden="true">
            <TrendingUp className="w-3.5 h-3.5" />
          </span>
          <span>
            <b>REACH</b>Digital marketing
          </span>
        </motion.div>

        <motion.div
          ref={(el) => {
            tagRefs.current[2] = el;
          }}
          className="float-tag tag-three"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
        >
          <span className="tag-icon" aria-hidden="true">
            <Search className="w-3.5 h-3.5" />
          </span>
          <span>
            <b>DISCOVER</b>Search visibility
          </span>
        </motion.div>

        <motion.div
          ref={(el) => {
            tagRefs.current[3] = el;
          }}
          className="float-tag tag-four"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <span className="tag-icon" aria-hidden="true">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span>
            <b>EXPRESS</b>Brand &amp; creative
          </span>
        </motion.div>

        {/* Live Telemetry Code Block (Desktop >= 1120px) */}
        <motion.div
          className="hero-terminal"
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          aria-hidden="true"
        >
          <div className="hero-term-head">
            <span className="hero-term-dot" />
            <span>axy://build</span>
          </div>
          <pre className="hero-term-code">
            <span className="t-kw">const</span> vision = {"{"}
            {"\n"}  design: <span className="t-str">&apos;purposeful&apos;</span>,
            {"\n"}  tech: <span className="t-str">&apos;scalable&apos;</span>,
            {"\n"}  growth: <span className="t-str">&apos;measurable&apos;</span>
            {"\n"}
            {"}"};
          </pre>
          <div className="hero-term-status">
            <span className="hero-term-cursor" />
            <span>compiling experience</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
