"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_EASE, AXY_VIEWPORT, fadeUpVariant } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

gsap.registerPlugin(ScrollTrigger);
import {
  Code2,
  TrendingUp,
  Search,
  Sparkles,
  Monitor,
  Smartphone,
  CheckCircle2,
  GitBranch,
  Layers,
  Target,
  SlidersHorizontal,
} from "lucide-react";

type EngineTabId = "web" | "marketing" | "seo" | "creative";

interface CodeLine {
  tokens: { text: string; type: "comment" | "key" | "str" | "plain" | "prop" }[];
}

interface EngineConfig {
  id: EngineTabId;
  label: string;
  shortLabel: string;
  previewTitle: string;
  codeTitle: string;
  caption: string;
  codeLines: CodeLine[];
}

const ENGINE_TABS: EngineConfig[] = [
  {
    id: "web",
    label: "Website Development",
    shortLabel: "Website",
    previewTitle: "axy://web-experience.preview",
    codeTitle: "web-blueprint.ts",
    caption: "ILLUSTRATIVE CAPABILITY SIMULATION",
    codeLines: [
      { tokens: [{ text: "// Progressive responsive interface build", type: "comment" }] },
      { tokens: [{ text: "const ", type: "key" }, { text: "platform = {", type: "plain" }] },
      { tokens: [{ text: "  design: ", type: "prop" }, { text: "'responsive-first'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  stack: [", type: "prop" }, { text: "'Next.js'", type: "str" }, { text: ", ", type: "plain" }, { text: "'TypeScript'", type: "str" }, { text: "],", type: "plain" }] },
      { tokens: [{ text: "  performance: ", type: "prop" }, { text: "'optimised'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  focus: ", type: "prop" }, { text: "'user experience'", type: "str" }] },
      { tokens: [{ text: "};", type: "plain" }] },
    ],
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    shortLabel: "Marketing",
    previewTitle: "axy://campaign-flow.preview",
    codeTitle: "campaign-blueprint.ts",
    caption: "ILLUSTRATIVE CAMPAIGN WORKFLOW",
    codeLines: [
      { tokens: [{ text: "// Connected audience & channel flow", type: "comment" }] },
      { tokens: [{ text: "const ", type: "key" }, { text: "campaign = {", type: "plain" }] },
      { tokens: [{ text: "  audience: ", type: "prop" }, { text: "'relevant'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  channels: [", type: "prop" }, { text: "'Meta'", type: "str" }, { text: ", ", type: "plain" }, { text: "'Google'", type: "str" }, { text: "],", type: "plain" }] },
      { tokens: [{ text: "  creative: ", type: "prop" }, { text: "'purposeful'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  optimise: ", type: "prop" }, { text: "'continuously'", type: "str" }] },
      { tokens: [{ text: "};", type: "plain" }] },
    ],
  },
  {
    id: "seo",
    label: "SEO Optimisation",
    shortLabel: "SEO",
    previewTitle: "axy://search-visibility.preview",
    codeTitle: "visibility-blueprint.ts",
    caption: "ILLUSTRATIVE SEO ARCHITECTURE",
    codeLines: [
      { tokens: [{ text: "// Crawlable hierarchy & metadata schema", type: "comment" }] },
      { tokens: [{ text: "const ", type: "key" }, { text: "visibility = {", type: "plain" }] },
      { tokens: [{ text: "  technical: ", type: "prop" }, { text: "'sound'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  content: ", type: "prop" }, { text: "'relevant'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  structure: ", type: "prop" }, { text: "'crawlable'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  local: ", type: "prop" }, { text: "'optimised'", type: "str" }] },
      { tokens: [{ text: "};", type: "plain" }] },
    ],
  },
  {
    id: "creative",
    label: "Brand & Creative",
    shortLabel: "Creative",
    previewTitle: "axy://brand-system.preview",
    codeTitle: "identity-blueprint.ts",
    caption: "ILLUSTRATIVE BRAND SYSTEM",
    codeLines: [
      { tokens: [{ text: "// Cohesive visual identity & guidelines", type: "comment" }] },
      { tokens: [{ text: "const ", type: "key" }, { text: "identity = {", type: "plain" }] },
      { tokens: [{ text: "  voice: ", type: "prop" }, { text: "'distinctive'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  visual: ", type: "prop" }, { text: "'consistent'", type: "str" }, { text: ",", type: "plain" }] },
      { tokens: [{ text: "  assets: [", type: "prop" }, { text: "'brand'", type: "str" }, { text: ", ", type: "plain" }, { text: "'social'", type: "str" }, { text: "],", type: "plain" }] },
      { tokens: [{ text: "  purpose: ", type: "prop" }, { text: "'recognition'", type: "str" }] },
      { tokens: [{ text: "};", type: "plain" }] },
    ],
  },
];

const STAGES = [
  { id: "architecture", title: "Architecture", desc: "Plan the right digital structure", tab: "web" as EngineTabId },
  { id: "development", title: "Development", desc: "Build responsive interactive code", tab: "marketing" as EngineTabId },
  { id: "optimisation", title: "Optimisation", desc: "Refine structure and visibility", tab: "seo" as EngineTabId },
  { id: "launch", title: "Launch", desc: "Align brand identity and launch", tab: "creative" as EngineTabId },
];

const TAB_ICONS: Record<EngineTabId, React.ReactNode> = {
  web: <Code2 className="w-3.5 h-3.5" aria-hidden="true" />,
  marketing: <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />,
  seo: <Search className="w-3.5 h-3.5" aria-hidden="true" />,
  creative: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />,
};

const SEO_NODES = [
  { id: "services", route: "/services", title: "Semantic Headings & Content", detail: "Structured H1-H3 hierarchy and descriptive meta tags." },
  { id: "local", route: "/local", title: "Local Search Presence", detail: "Regional discovery signals and clean contact schema." },
  { id: "schema", route: "JSON-LD", title: "Technical Foundation", detail: "XML sitemap, crawl rules and structured page markup." },
] as const;

const BRAND_PALETTES = [
  { id: "axy", name: "AXY Core", colors: ["#F6F5FF", "#0B1024", "#4169F5", "#9163F5"], accent: "#4169F5" },
  { id: "violet", name: "Violet Aura", colors: ["#EDE9FF", "#1A1446", "#9163F5", "#698EFF"], accent: "#9163F5" },
  { id: "ink", name: "Editorial", colors: ["#FFFFFF", "#171C35", "#69718C", "#4169F5"], accent: "#171C35" },
] as const;

export const EngineeredImpactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const manualLockRef = useRef<boolean>(false);
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeTab, setActiveTab] = useState<EngineTabId>("web");
  const [webStage, setWebStage] = useState<"wireframe" | "structure" | "ui">("ui");
  const [webViewport, setWebViewport] = useState<"desktop" | "mobile">("desktop");
  const [mktChannel, setMktChannel] = useState<"meta" | "google">("meta");
  const [mktStageIdx, setMktStageIdx] = useState<number>(1);
  const [seoNodeId, setSeoNodeId] = useState<string>("services");
  const [brandPaletteId, setBrandPaletteId] = useState<string>("axy");
  const [brandView, setBrandView] = useState<"system" | "social">("system");
  const [visibleLines, setVisibleLines] = useState<number>(7);

  const handleManualTab = (tab: EngineTabId) => {
    manualLockRef.current = true;
    setActiveTab(tab);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;

    const tabOrder: EngineTabId[] = ["web", "marketing", "seo", "creative"];
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 64px",
        end: "+=420",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (manualLockRef.current) return;
          const idx = Math.min(3, Math.floor(self.progress * 3.99));
          const targetTab = tabOrder[idx];
          if (targetTab) setActiveTab((prev) => (prev === targetTab ? prev : targetTab));
        },
        onLeaveBack: () => {
          manualLockRef.current = false;
        },
      });
      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, []);

  const currentTab = ENGINE_TABS.find((t) => t.id === activeTab) || ENGINE_TABS[0];
  const currentSeoNode = SEO_NODES.find((n) => n.id === seoNodeId) || SEO_NODES[0];
  const currentBrandPalette = BRAND_PALETTES.find((p) => p.id === brandPaletteId) || BRAND_PALETTES[0];

  useEffect(() => {
    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setVisibleLines(currentTab.codeLines.length));
      return () => cancelAnimationFrame(frame);
    }

    const startFrame = requestAnimationFrame(() => setVisibleLines(1));
    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= currentTab.codeLines.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 65);

    return () => {
      cancelAnimationFrame(startFrame);
      clearInterval(timer);
    };
  }, [activeTab, currentTab.codeLines.length, prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="section engine-section" id="engine">
      <div className="engine-radial-bg" aria-hidden="true" />

      <div className="wrap engine-grid">
        <motion.div
          className="engine-intro"
          variants={prefersReducedMotion ? undefined : fadeUpVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
          transition={{ ease: AXY_EASE }}
        >
          <span className="eyebrow light">Interactive deep-dive</span>

          <h2>
            <KineticLine delay={0.04}>Engineered for</KineticLine>
            <KineticLine delay={0.12}>
              <span className="grad-text">impact</span> at every layer.
            </KineticLine>
          </h2>

          <p className="engine-copy">
            Explore how we architect, build and connect websites, marketing systems,
            search visibility and visual identity.
          </p>

          <div className="engine-stage-list">
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleManualTab(st.tab)}
                className={`engine-stage-item ${st.tab === activeTab ? "highlighted" : ""}`}
              >
                <span className="engine-stage-icon" aria-hidden="true">
                  {TAB_ICONS[st.tab]}
                </span>
                <div className="text-left">
                  <b>{st.title}</b>
                  <span>{st.desc}</span>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="engine-bench"
          variants={prefersReducedMotion ? undefined : fadeUpVariant}
          custom={0.08}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
          transition={{ ease: AXY_EASE }}
        >
          <div className="engine-tabs" role="tablist" aria-label="Technical Demonstrations">
            {ENGINE_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleManualTab(tab.id)}
                  className={`engine-tab ${isActive ? "active" : ""}`}
                >
                  {TAB_ICONS[tab.id]}
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="engine-windows">
            {/* Left Workbench Window: Interactive System Simulation */}
            <div className="engine-win">
              <div className="engine-win-bar">
                <div className="engine-win-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="engine-win-title">{currentTab.previewTitle}</span>
                <span className="engine-win-pill">Interactive</span>
              </div>

              <div className="engine-win-body">
                <AnimatePresence mode="wait">
                  {/* A. WEBSITE DEVELOPMENT */}
                  {activeTab === "web" && (
                    <motion.div
                      key="demo-web"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: AXY_EASE }}
                      className="demo-web"
                    >
                      <div className="demo-controls">
                        <div className="demo-seg">
                          <button
                            type="button"
                            onClick={() => setWebStage("wireframe")}
                            className={webStage === "wireframe" ? "on" : ""}
                          >
                            Wireframe
                          </button>
                          <button
                            type="button"
                            onClick={() => setWebStage("structure")}
                            className={webStage === "structure" ? "on" : ""}
                          >
                            Layout
                          </button>
                          <button
                            type="button"
                            onClick={() => setWebStage("ui")}
                            className={webStage === "ui" ? "on" : ""}
                          >
                            Live UI
                          </button>
                        </div>

                        <div className="demo-seg">
                          <button
                            type="button"
                            aria-label="Desktop preview"
                            onClick={() => setWebViewport("desktop")}
                            className={webViewport === "desktop" ? "on" : ""}
                          >
                            <Monitor className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            aria-label="Mobile preview"
                            onClick={() => setWebViewport("mobile")}
                            className={webViewport === "mobile" ? "on" : ""}
                          >
                            <Smartphone className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className={`demo-web-canvas ${webStage} ${webViewport}`}>
                        <div className="dw-nav">
                          <span className="dw-brand" />
                          <div className="dw-links">
                            <i />
                            <i />
                            <i />
                          </div>
                          <span className="dw-cta-sm" />
                        </div>

                        <div className="dw-hero">
                          <div className="dw-hero-copy">
                            <span className="dw-line wide" />
                            <span className="dw-line mid" />
                            <span className="dw-btn" />
                          </div>
                          <div className="dw-hero-orb" />
                        </div>

                        <div className="dw-cards">
                          <div className="dw-card" />
                          <div className="dw-card" />
                          <div className="dw-card" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* B. DIGITAL MARKETING */}
                  {activeTab === "marketing" && (
                    <motion.div
                      key="demo-marketing"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: AXY_EASE }}
                      className="demo-mkt"
                    >
                      <div className="demo-controls">
                        <span className="demo-sub">Channel signal flow:</span>
                        <div className="demo-seg">
                          <button
                            type="button"
                            onClick={() => setMktChannel("meta")}
                            className={mktChannel === "meta" ? "on" : ""}
                          >
                            Meta Ads
                          </button>
                          <button
                            type="button"
                            onClick={() => setMktChannel("google")}
                            className={mktChannel === "google" ? "on" : ""}
                          >
                            Google Ads
                          </button>
                        </div>
                      </div>

                      <div className="demo-mkt-graph">
                        {[
                          { idx: 0, icon: <Target className="w-3.5 h-3.5 text-[#8ba8ff]" />, title: "Audience", meta: mktChannel === "meta" ? "Interests & Region" : "Search Intent" },
                          { idx: 1, icon: <Layers className="w-3.5 h-3.5 text-[#a78bfa]" />, title: mktChannel === "meta" ? "Meta Ad Creative" : "Search Ad Copy", meta: "Campaign Delivery" },
                          { idx: 2, icon: <SlidersHorizontal className="w-3.5 h-3.5 text-[#8ba8ff]" />, title: "Optimisation", meta: "Enquiry Alignment" },
                        ].map((node, nIdx) => (
                          <React.Fragment key={node.title}>
                            <button
                              type="button"
                              onClick={() => setMktStageIdx(node.idx)}
                              className={`dm-node ${mktStageIdx === node.idx ? "active" : ""}`}
                            >
                              <span className="inline-flex items-center gap-2">
                                {node.icon}
                                <b>{node.title}</b>
                              </span>
                              <span>{node.meta}</span>
                            </button>
                            {nIdx < 2 && (
                              <div className="dm-connector" aria-hidden="true">
                                <span className="dm-pulse" />
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* C. SEO OPTIMISATION */}
                  {activeTab === "seo" && (
                    <motion.div
                      key="demo-seo"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: AXY_EASE }}
                      className="demo-seo"
                    >
                      <div className="ds-tree">
                        <div className="ds-root">
                          <GitBranch className="w-3.5 h-3.5 text-[#8ba8ff]" />
                          <span>/ (Root Domain)</span>
                          <span className="ds-badge">Crawlable Tree</span>
                        </div>

                        <div className="ds-children">
                          {SEO_NODES.map((node) => (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => setSeoNodeId(node.id)}
                              className={`ds-node ${seoNodeId === node.id ? "active" : ""}`}
                            >
                              <b>{node.route}</b>
                              <span>{node.title}</span>
                            </button>
                          ))}
                        </div>

                        <div className="ds-inspector">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6f96ff] shrink-0" />
                          <span>{currentSeoNode.detail}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* D. BRAND & CREATIVE */}
                  {activeTab === "creative" && (
                    <motion.div
                      key="demo-creative"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: AXY_EASE }}
                      className="demo-creative"
                    >
                      <div className="demo-controls">
                        <div className="demo-seg">
                          {BRAND_PALETTES.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setBrandPaletteId(p.id)}
                              className={brandPaletteId === p.id ? "on" : ""}
                            >
                              {p.name}
                            </button>
                          ))}
                        </div>

                        <div className="demo-seg">
                          <button
                            type="button"
                            onClick={() => setBrandView("system")}
                            className={brandView === "system" ? "on" : ""}
                          >
                            System
                          </button>
                          <button
                            type="button"
                            onClick={() => setBrandView("social")}
                            className={brandView === "social" ? "on" : ""}
                          >
                            Layout
                          </button>
                        </div>
                      </div>

                      {brandView === "system" ? (
                        <div className="dc-board">
                          <div className="dc-identity-card">
                            <div className="dc-logo-wrap">
                              <Image
                                src="/brand/axy-logo-mark.jpg"
                                alt="AXY Identity mark"
                                width={38}
                                height={38}
                                className="rounded-full object-cover"
                              />
                            </div>
                            <div>
                              <b>Brand System · {currentBrandPalette.name}</b>
                              <span>Safe-Space Grid &amp; Guidelines</span>
                            </div>
                          </div>

                          <div className="dc-tokens-row">
                            <div className="dc-token">
                              <span className="dc-aa" style={{ color: currentBrandPalette.colors[0] }}>Aa</span>
                              <small>Space Grotesk</small>
                            </div>
                            <div className="dc-token">
                              <div className="dc-swatches">
                                {currentBrandPalette.colors.map((hex) => (
                                  <i key={hex} style={{ background: hex }} />
                                ))}
                              </div>
                              <small>Color Tokens</small>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="dc-layout-preview"
                          style={{ borderColor: currentBrandPalette.accent }}
                        >
                          <div className="dc-lp-head">
                            <span
                              className="dc-lp-badge"
                              style={{ background: currentBrandPalette.accent }}
                            >
                              Campaign Frame
                            </span>
                            <span className="text-[10px] text-[#a7b6dc] font-mono">1080 × 1350</span>
                          </div>
                          <div className="dc-lp-title">Consistent Visual Communication</div>
                          <div className="dc-lp-bars">
                            <span style={{ background: currentBrandPalette.colors[2] }} />
                            <span style={{ background: currentBrandPalette.colors[3] }} />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Workbench Window: Progressive Syntax-Highlighted Code Blueprint */}
            <div className="engine-win">
              <div className="engine-win-bar">
                <div className="engine-win-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="engine-win-title">{currentTab.codeTitle}</span>
                <span className="engine-win-pill violet">TypeScript</span>
              </div>

              <div className="engine-code-area">
                <pre className="engine-code-pre">
                  {currentTab.codeLines.map((line, i) => {
                    const isShown = i < visibleLines;
                    return (
                      <div
                        key={`${currentTab.id}-line-${i}`}
                        className={`engine-code-line ${isShown ? "visible" : ""}`}
                      >
                        <span className="engine-ln">{String(i + 1).padStart(2, "0")}</span>
                        <code>
                          {line.tokens.map((tok, tIdx) => (
                            <span key={tIdx} className={`tok-${tok.type}`}>
                              {tok.text}
                            </span>
                          ))}
                        </code>
                      </div>
                    );
                  })}
                </pre>

                <div className="engine-progress-track" aria-hidden="true">
                  <div
                    className="engine-progress-fill"
                    style={{
                      width: `${Math.round(
                        (visibleLines / currentTab.codeLines.length) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="engine-bench-foot">
            <span>{currentTab.caption}</span>
            <span>AXY / ENGINEERING WORKBENCH</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
