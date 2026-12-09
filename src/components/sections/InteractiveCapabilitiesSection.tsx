"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Code2, TrendingUp, Search, Sparkles, Check } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { CAPABILITIES } from "@/data/siteData";

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  "web-development": <Code2 className="w-4 h-4" aria-hidden="true" />,
  "digital-marketing": <TrendingUp className="w-4 h-4" aria-hidden="true" />,
  "seo-optimization": <Search className="w-4 h-4" aria-hidden="true" />,
  "brand-creative": <Sparkles className="w-4 h-4" aria-hidden="true" />,
};

export const InteractiveCapabilitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(CAPABILITIES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const currentCapability =
    CAPABILITIES.find((c) => c.id === activeTab) || CAPABILITIES[0];

  return (
    <section className="section interactive-cap" id="interactive-capabilities">
      <div className="wrap">
        <SectionHead
          eyebrow="Interactive Deep-Dive"
          title="Engineered for impact at every layer."
          description="Explore how our integrated capabilities fit together to power measurable business growth."
          className="text-center mx-auto"
        />

        {/* Segmented Capability Switcher */}
        <div className="cap-tabs" role="tablist" aria-label="AXY Capabilities Explorer">
          {CAPABILITIES.map((cap) => {
            const isActive = cap.id === activeTab;
            return (
              <button
                key={cap.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                className={`cap-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(cap.id)}
              >
                <span className="shrink-0">{CAPABILITY_ICONS[cap.id] || cap.icon}</span>
                <span>{cap.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Architectural Workbench */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCapability.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.2, 0.75, 0.25, 1] }}
            className="interactive-panel"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#edf2ff] text-[#3563f5] grid place-items-center shrink-0">
                  {CAPABILITY_ICONS[currentCapability.id] || currentCapability.icon}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3563f5]">
                  Architecture &amp; Execution
                </span>
              </div>

              <h3 className="font-heading text-2xl md:text-3xl font-semibold tracking-tight mb-3.5 text-[#101522]">
                {currentCapability.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#5c667a] mb-6">
                {currentCapability.description}
              </p>

              <div className="space-y-3 mb-7">
                {currentCapability.features?.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-[13px] text-[#1e293b]">
                    <span className="w-5 h-5 rounded-full bg-[#3563f514] text-[#3563f5] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3.5 flex-wrap">
                <Button variant="primary" href="#contact">
                  Consult our team
                </Button>
                {currentCapability.metrics && (
                  <span className="text-xs font-semibold text-[#3563f5] bg-[#3563f50f] px-3.5 py-2 rounded-full border border-[#3563f522]">
                    Focus: {currentCapability.metrics}
                  </span>
                )}
              </div>
            </div>

            {/* Conceptual Capability Preview Window (No fabricated metrics) */}
            <div className="interactive-screen">
              <div className="flex items-center justify-between pb-3 border-b border-[#233766]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <div className="w-2 h-2 rounded-full bg-white/25" />
                  <div className="w-2 h-2 rounded-full bg-white/25" />
                  <div className="w-2 h-2 rounded-full bg-[#3563f5]" />
                </div>
                <div className="text-[11px] font-mono text-[#8eb4ff]">
                  axy://{currentCapability.id}.blueprint
                </div>
                <div className="text-[10px] font-mono text-[#7b96cf]">Preview</div>
              </div>

              <div className="py-6 font-mono text-xs">
                {currentCapability.id === "web-development" && (
                  <div className="space-y-2.5">
                    <p className="text-[#8eb4ff]">{"// Next.js App Router Architecture"}</p>
                    <p className="text-[#e2e8f0]">
                      export async function <span className="text-[#6e9aff]">BuildPlatform</span>() &#123;
                    </p>
                    <p className="pl-4 text-[#9cb0d8]">
                      architecture: <span className="text-[#a3c4ff]">&quot;responsive-first&quot;</span>,
                    </p>
                    <p className="pl-4 text-[#9cb0d8]">
                      stack: [&apos;Next.js&apos;, &apos;TypeScript&apos;, &apos;Tailwind&apos;],
                    </p>
                    <p className="pl-4 text-[#9cb0d8]">
                      focus: <span className="text-[#76a1ff]">&quot;conversion-ready-flows&quot;</span>
                    </p>
                    <p className="text-[#e2e8f0]">&#125;</p>
                  </div>
                )}

                {currentCapability.id === "digital-marketing" && (
                  <div className="space-y-3.5">
                    <div className="flex justify-between text-[11px] text-[#9cb0d8]">
                      <span>Campaign Structure</span>
                      <span className="text-[#8cb0ff]">Full-Funnel</span>
                    </div>
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-[10.5px] mb-1.5 text-[#dce5f8]">
                          <span>Google Search Intent</span>
                          <span className="text-[#76a1ff]">High-Intent Capture</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#172342] overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#3563f5] to-[#76a1ff] w-[82%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10.5px] mb-1.5 text-[#dce5f8]">
                          <span>Meta Audience Retargeting</span>
                          <span className="text-[#76a1ff]">Creative Testing</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#172342] overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#3563f5] to-[#76a1ff] w-[68%]" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {currentCapability.id === "seo-optimization" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-[#111e40] border border-[#233766]">
                      <div className="text-[10px] text-[#8cb0ff] uppercase tracking-wider mb-2">
                        Technical Search Foundations
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center pt-1">
                        <div className="py-1.5 px-1 rounded-lg bg-[#0b142d] border border-white/5">
                          <div className="text-[#8cb0ff] font-bold text-xs">Speed</div>
                          <div className="text-[9.5px] text-[#94a3b8] mt-0.5">Core Vitals</div>
                        </div>
                        <div className="py-1.5 px-1 rounded-lg bg-[#0b142d] border border-white/5">
                          <div className="text-[#8cb0ff] font-bold text-xs">Schema</div>
                          <div className="text-[9.5px] text-[#94a3b8] mt-0.5">Structured Data</div>
                        </div>
                        <div className="py-1.5 px-1 rounded-lg bg-[#0b142d] border border-white/5">
                          <div className="text-[#8cb0ff] font-bold text-xs">Local</div>
                          <div className="text-[9.5px] text-[#94a3b8] mt-0.5">Business Profile</div>
                        </div>
                      </div>
                    </div>
                    <div className="text-[11px] text-[#9cb0d8]">
                      ✓ Semantic HTML &bull; On-Page Hierarchy &bull; Intent Mapping
                    </div>
                  </div>
                )}

                {currentCapability.id === "brand-creative" && (
                  <div className="space-y-3.5">
                    <div className="text-[11px] text-[#9cb0d8]">
                      Design Tokens &amp; Identity System
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-lg bg-[#3563f5] border border-white/15"
                        title="Cobalt Blue"
                      />
                      <div
                        className="w-8 h-8 rounded-lg bg-[#76a1ff] border border-white/15"
                        title="Ice Blue"
                      />
                      <div
                        className="w-8 h-8 rounded-lg bg-[#080d1b] border border-[#2c437d]"
                        title="Midnight Navy"
                      />
                      <div
                        className="w-8 h-8 rounded-lg bg-[#f5f7fb] border border-white/20"
                        title="Clean Neutral"
                      />
                    </div>
                    <div className="text-xs text-[#e2e8f0] font-heading font-semibold pt-1">
                      Space Grotesk + DM Sans Typography
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#233766] text-[10px] text-[#8299cc]">
                <span>Illustrative capability view</span>
                <span>AXY System Architecture</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
