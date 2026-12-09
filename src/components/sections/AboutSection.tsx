"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AboutEcosystemVisual } from "@/components/visuals/AboutEcosystemVisual";

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="section about-section" id="about">
      <div className="wrap about-grid">
        <motion.div
          className="about-copy"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">About AXY</span>

          <h2>
            Technology with <span className="grad-text">purpose.</span>
            <br />
            Design with direction.
          </h2>

          <p className="about-lead">
            AXY Technologies is a digital solutions company helping businesses build,
            market and grow in the digital world. We bring technology, creativity and
            strategy together to create practical digital experiences.
          </p>

          <div className="about-pillars">
            <div className="about-pillar">
              <b>BUILD</b>
              <span>Digital experiences</span>
            </div>
            <div className="about-pillar">
              <b>AMPLIFY</b>
              <span>Your reach</span>
            </div>
            <div className="about-pillar">
              <b>CREATE</b>
              <span>Lasting impact</span>
            </div>
          </div>

          <div className="about-actions">
            <Button variant="primary" href="#process">
              How we work
            </Button>
          </div>
        </motion.div>

        <AboutEcosystemVisual />
      </div>
    </section>
  );
};
