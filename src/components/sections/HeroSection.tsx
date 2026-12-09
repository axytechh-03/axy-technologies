"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/visuals/HeroVisual";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_DURATION, AXY_EASE } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="hero" id="home">
      <div className="hero-mesh-bg" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: AXY_EASE }}
          >
            Your vision. Built digitally.
          </motion.div>

          <h1>
            <KineticLine immediate delay={0.05}>
              Build. Market.
            </KineticLine>
            <KineticLine immediate delay={0.14}>
              Grow <span className="hero-grad">Digitally.</span>
            </KineticLine>
          </h1>

          <motion.p
            className="hero-desc"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: AXY_DURATION.textReveal, delay: 0.24, ease: AXY_EASE }}
          >
            We turn ideas into scalable digital experiences through technology,
            design and growth strategies.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.34, ease: AXY_EASE }}
          >
            <Button variant="primary" href="#contact">
              Start a Project
            </Button>
            <Button variant="ghost" href="#work" showArrow={false}>
              Explore Our Work
            </Button>
          </motion.div>

          <motion.div
            className="hero-note"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.44, ease: AXY_EASE }}
          >
            <i className="pulse" aria-hidden="true" /> Thoughtful digital solutions. Built
            around your business.
          </motion.div>
        </div>

        <HeroVisual />
      </div>

      <div className="scroll-cue" aria-hidden="true">
        Scroll to explore
      </div>
    </section>
  );
};
