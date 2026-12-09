"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactBackdropCanvas } from "@/components/visuals/ContactBackdropCanvas";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_EASE, AXY_VIEWPORT, fadeUpVariant } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setPointerOffset({ x: nx * 14, y: ny * 10 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="section contact-section"
      id="contact"
    >
      <ContactBackdropCanvas />
      <div className="contact-glow-bg" aria-hidden="true" />

      <div className="wrap contact-grid">
        <motion.div
          className="contact-intro"
          variants={prefersReducedMotion ? undefined : fadeUpVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
          transition={{ ease: AXY_EASE }}
        >
          <span className="eyebrow light">Have a project in mind?</span>
          <h2>
            <KineticLine delay={0.04}>Let&apos;s make your</KineticLine>
            <KineticLine delay={0.12}>
              next move <span className="grad-text">meaningful.</span>
            </KineticLine>
          </h2>
          <p className="contact-copy">
            Tell us a little about your business and what you&apos;re looking to achieve.
            We&apos;ll start with a conversation and help you find the right way forward.
          </p>

          {/* Animated Idea -> Digital Product Pipeline Visual */}
          <motion.div
            className="contact-pipeline-visual"
            animate={prefersReducedMotion ? undefined : { x: pointerOffset.x * 0.45, y: pointerOffset.y * 0.45 }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            aria-hidden="true"
          >
            <div className="cp-node">
              <span className="cp-ring" />
              <span className="cp-core" />
              <b>Idea</b>
            </div>

            <svg className="cp-beam" viewBox="0 0 110 24" fill="none">
              <defs>
                <linearGradient id="cpBeamGrad" x1="0" y1="12" x2="110" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4169F5" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#9163F5" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#4169F5" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <path d="M 4 12 H 106" stroke="rgba(145, 170, 255, 0.25)" strokeWidth="1.5" strokeDasharray="4 5" />
              <path d="M 4 12 H 106" stroke="url(#cpBeamGrad)" strokeWidth="2" className="cp-signal-line" />
            </svg>

            <div className="cp-node mid">
              <span className="cp-orbit" />
              <span className="cp-core blue" />
              <b>Architecture</b>
            </div>

            <svg className="cp-beam" viewBox="0 0 110 24" fill="none">
              <path d="M 4 12 H 106" stroke="rgba(145, 170, 255, 0.25)" strokeWidth="1.5" strokeDasharray="4 5" />
              <path d="M 4 12 H 106" stroke="url(#cpBeamGrad)" strokeWidth="2" className="cp-signal-line delayed" />
            </svg>

            <div className="cp-node end">
              <span className="cp-core violet" />
              <b>Digital Product</b>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : fadeUpVariant}
          custom={0.08}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
        >
          <EnquiryForm idPrefix="contact-" formId="contactForm" />
        </motion.div>
      </div>
    </section>
  );
};
