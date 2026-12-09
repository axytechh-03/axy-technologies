"use client";

import React, { useEffect, useRef } from "react";

/**
 * ContactBackdropCanvas
 *
 * Subtle, GPU-light 2D ambient node constellation rendered behind the dark Contact section.
 * Respects prefers-reduced-motion and pauses when scrolled out of view.
 */
export const ContactBackdropCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;

    const setSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(parent.clientWidth * dpr);
      canvas.height = Math.floor(parent.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 137) % 100) / 100,
      y: ((i * 73) % 100) / 100,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00018 + (i % 5) * 0.00004)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.00014 + (i % 4) * 0.00003)),
      r: i % 4 === 0 ? 2 : 1.3,
      violet: i % 5 === 0,
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const resizeObs = new ResizeObserver(setSize);
    if (canvas.parentElement) resizeObs.observe(canvas.parentElement);

    const draw = () => {
      animId = requestAnimationFrame(draw);
      if (!isVisible) return;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0.02 || n.x > 0.98) n.vx *= -1;
        if (n.y < 0.02 || n.y > 0.98) n.vy *= -1;
      }

      // Subtle connecting lines between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x * w;
        const ay = a.y * h;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * w;
          const by = b.y * h;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < 170) {
            ctx.strokeStyle = `rgba(65, 105, 245, ${(1 - dist / 170) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        ctx.fillStyle = a.violet
          ? "rgba(145, 99, 245, 0.45)"
          : "rgba(118, 161, 255, 0.42)";
        ctx.beginPath();
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObs.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="contact-backdrop-canvas"
      aria-hidden="true"
    />
  );
};
