"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AboutEcosystemVisual } from "@/components/visuals/AboutEcosystemVisual";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_EASE, AXY_VIEWPORT, fadeUpVariant, staggerContainerVariant } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="section about-section" id="about">
      <div className="wrap about-grid">
        <motion.div
          className="about-copy"
          variants={prefersReducedMotion ? undefined : staggerContainerVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
        >
          <motion.span variants={fadeUpVariant} custom={0} className="eyebrow">
            About AXY
          </motion.span>

          <h2>
            <KineticLine delay={0.04}>
              Technology with <span className="grad-text">purpose.</span>
            </KineticLine>
            <KineticLine delay={0.14}>Design with direction.</KineticLine>
          </h2>

          <motion.p variants={fadeUpVariant} custom={0.18} className="about-lead">
            AXY Technologies is a digital solutions company helping businesses build,
            market and grow in the digital world. We bring technology, creativity and
            strategy together to create practical digital experiences.
          </motion.p>

          <motion.div variants={fadeUpVariant} custom={0.26} className="about-pillars">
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
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            custom={0.34}
            transition={{ ease: AXY_EASE }}
            className="about-actions"
          >
            <Button variant="primary" href="#process">
              How we work
            </Button>
          </motion.div>
        </motion.div>

        <AboutEcosystemVisual />
      </div>
    </section>
  );
};
