"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/visuals/HeroVisual";

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <section className="hero" id="home">
      <div className="hero-mesh-bg" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.div
            className="hero-kicker"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeCurve }}
          >
            Your vision. Built digitally.
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.08, ease: easeCurve }}
          >
            Build. Market.
            <br />
            Grow <span className="hero-grad">Digitally.</span>
          </motion.h1>

          <motion.p
            className="hero-desc"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: easeCurve }}
          >
            We turn ideas into scalable digital experiences through technology,
            design and growth strategies.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: easeCurve }}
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
            transition={{ duration: 0.6, delay: 0.34, ease: easeCurve }}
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
