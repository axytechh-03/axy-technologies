"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Check } from "lucide-react";
import { ProjectArt } from "@/components/visuals/ProjectArt";
import { PROJECTS } from "@/data/siteData";
import { ProjectConcept } from "@/types";
import { openEnquiryPopup } from "@/components/ui/EnquiryPopup";
import { KineticLine, RevealMask } from "@/components/ui/MotionPrimitives";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export const PortfolioSection: React.FC = () => {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectConcept | null>(null);

  const activeProject = PROJECTS[activeIdx] || PROJECTS[0];

  return (
    <section className="section work-section" id="work">
      <div className="wrap">
        <div className="work-head-row">
          <div>
            <span className="eyebrow light">Our work</span>
            <h2>
              <KineticLine delay={0.04}>
                Digital experiences,{" "}
                <span className="grad-text">built with intention.</span>
              </KineticLine>
            </h2>
            <p className="work-copy">
              Explore client platforms and concept architecture crafted across desktop
              and mobile viewports.
            </p>
          </div>
        </div>

        {/* Asymmetric Interactive Showcase Architecture */}
        <div className="work-showcase">
          <div className="work-stage-panel">
                <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 10, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, scale: 0.99 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="work-stage-inner"
              >
                <ProjectArt project={activeProject} featured />

                <div className="work-stage-footer">
                  <div className="work-stage-meta">
                    <span className="project-cat">{activeProject.category}</span>
                    {activeProject.isConcept && (
                      <span className="concept-badge">Concept Project</span>
                    )}
                  </div>

                  <h3>{activeProject.title}</h3>
                  <p className="work-stage-desc">{activeProject.description}</p>

                  <div className="work-stage-actions">
                    <div className="project-tags-row">
                      {activeProject.techLabels.map((label) => (
                        <span key={label} className="project-tag-chip">
                          {label}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeProject)}
                      className="project-inspect-btn"
                    >
                      <span>Inspect showcase details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="work-selector-rail" role="tablist" aria-label="Featured Projects">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`work-selector-card ${isSelected ? "active" : ""}`}
                >
                  <div className="work-sel-top">
                    <span className="work-sel-marker" aria-hidden="true" />
                    {project.isConcept && (
                      <span className="concept-badge">Concept</span>
                    )}
                  </div>

                  <h4>{project.title}</h4>
                  <span className="work-sel-cat">{project.category}</span>

                  <div className="work-sel-arrow">
                    <span>{isSelected ? "Active Showcase" : "Preview project"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <p className="project-disclaimer">
          Client showcases feature platforms built by AXY Technologies. Kaelen Ross is
          clearly marked as an exploratory design concept.
        </p>
      </div>

      {/* Interactive Showcase Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[9980] bg-[#070B19]/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[660px] rounded-2xl bg-[#0B1024] border border-[#91aaff38] p-6 text-white shadow-2xl max-h-[88dvh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9eb7ff]">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold mt-1 flex items-center gap-2.5 flex-wrap">
                    <span>{selectedProject.title}</span>
                    {selectedProject.isConcept && (
                      <span className="concept-badge">Concept</span>
                    )}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close showcase details"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedProject.previewImage && (
                <RevealMask
                  variant="scale"
                  immediate
                  className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 mb-5 bg-[#070B19]"
                >
                  <Image
                    src={selectedProject.previewImage}
                    alt={`${selectedProject.title} preview`}
                    fill
                    sizes="620px"
                    className="object-cover object-top"
                  />
                </RevealMask>
              )}

              <p className="text-sm text-[#c4d0ec] leading-relaxed mb-4">
                {selectedProject.description}
              </p>

              <ul className="space-y-2 mb-6">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-[#e0e7ff]">
                    <Check className="w-4 h-4 text-[#4169F5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-4 flex-wrap pt-4 border-t border-white/10">
                <div className="flex gap-2 flex-wrap">
                  {selectedProject.techLabels.map((tag) => (
                    <span key={tag} className="project-tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    openEnquiryPopup("Website development");
                  }}
                  className="btn btn-primary"
                >
                  Discuss a similar project <span className="arrow">↗</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
