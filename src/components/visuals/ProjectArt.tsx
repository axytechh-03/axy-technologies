"use client";

import React from "react";
import Image from "next/image";
import { ProjectConcept } from "@/types";
import { RevealMask } from "@/components/ui/MotionPrimitives";

interface ProjectArtProps {
  project: ProjectConcept;
  featured?: boolean;
}

export const ProjectArt: React.FC<ProjectArtProps> = ({
  project,
  featured = false,
}) => {
  return (
    <div className={`project-art ${featured ? "featured" : ""} ${project.theme}`}>
      <div className="project-art-glow" aria-hidden="true" />

      {/* Desktop Layer */}
      <RevealMask
        variant="scale"
        immediate={featured}
        className="project-browser primary"
      >
        <div className="project-browser-top">
          <i />
          <i />
          <i />
          <span className="project-browser-url">{project.browserTitle}</span>
        </div>

        <div className="project-browser-screen">
          {project.theme === "bhavatarini" && (
            <Image
              src="/images/projects/bhavatarini-showcase.jpg"
              alt="Bhavatarini Catering Service website preview"
              fill
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover object-top"
            />
          )}

          {project.theme === "velavan" && (
            <Image
              src="/images/projects/velavan-gallery.jpg"
              alt="Velavan Catering Service gallery website preview"
              fill
              sizes="(max-width: 768px) 92vw, 560px"
              className="object-cover object-top"
            />
          )}

          {project.theme === "portfolio" && (
            <div className="kaelen-concept-ui">
              <div className="kaelen-top">
                <span className="kaelen-monogram">KR</span>
                <span className="kaelen-tag">Concept Study</span>
              </div>
              <div className="kaelen-headline">KAELEN ROSS</div>
              <div className="kaelen-sub">Principal Product Designer · Digital Systems</div>
              <div className="kaelen-grid">
                <span className="kaelen-tile" />
                <span className="kaelen-tile accent" />
              </div>
            </div>
          )}
        </div>
      </RevealMask>

      {/* Overlapping Mobile Device Preview */}
      <RevealMask
        variant="vertical"
        delay={0.12}
        immediate={featured}
        className="project-mobile-frame"
      >
        <div className="project-mob-notch" />
        <div className="project-mob-screen">
          {project.theme === "bhavatarini" && (
            <Image
              src="/images/traditional-meals.jpg"
              alt="Bhavatarini Catering mobile dish photography"
              fill
              sizes="140px"
              className="object-cover"
            />
          )}
          {project.theme === "velavan" && (
            <Image
              src="/images/velavan-preview.png"
              alt="Velavan Catering mobile hero preview"
              fill
              sizes="140px"
              className="object-cover object-top"
            />
          )}
          {project.theme === "portfolio" && (
            <div className="kaelen-mob-mini">
              <span className="km-dot" />
              <span className="km-bar" />
              <span className="km-bar short" />
            </div>
          )}
        </div>
      </RevealMask>
    </div>
  );
};
