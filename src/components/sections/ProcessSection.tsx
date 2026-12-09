"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Map, Code2, Rocket } from "lucide-react";
import { PROCESS_STEPS } from "@/data/siteData";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [
  <Search key="discover" className="w-5 h-5" aria-hidden="true" />,
  <Map key="plan" className="w-5 h-5" aria-hidden="true" />,
  <Code2 key="create" className="w-5 h-5" aria-hidden="true" />,
  <Rocket key="deliver" className="w-5 h-5" aria-hidden="true" />,
];

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-track-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        ".process-step-card",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] || PROCESS_STEPS[0];

  return (
    <section ref={sectionRef} className="section process-section" id="process">
      <div className="wrap">
        <div className="process-head">
          <div>
            <span className="eyebrow">Our process</span>
            <h2>
              <KineticLine delay={0.04}>
                A clear path from <span className="grad-text">idea to impact.</span>
              </KineticLine>
            </h2>
          </div>
          <p className="process-copy">
            A simple, transparent and collaborative process that turns your vision
            into a digital experience.
          </p>
        </div>

        {/* Connected Scroll-Driven Journey */}
        <div className="process-journey">
          <div className="process-track" aria-hidden="true">
            <div className="process-track-fill" />
          </div>

          <div className="process-steps-grid">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.title}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`process-step-card ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "step" : undefined}
                >
                  <div className="process-orb">
                    <span className="process-orb-icon">{STEP_ICONS[idx]}</span>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Inspector Readout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: AXY_EASE }}
            className="process-detail-bar"
            aria-live="polite"
          >
            <div className="process-detail-stage">
              <span className="process-detail-tag">{currentStep.title} stage</span>
              <strong>{currentStep.focus}</strong>
            </div>
            <p className="process-detail-text">{currentStep.description}</p>
            <span className="process-deliverable">{currentStep.deliverable}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
