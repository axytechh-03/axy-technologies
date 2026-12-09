"use client";

import React, { useState } from "react";
import { IMPACT_PILLARS } from "@/data/siteData";

export const BusinessOpportunitySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section className="section impact" id="focus">
      <div className="impact-grid-bg" aria-hidden="true" />
      <div className="wrap impact-grid">
        <div className="impact-intro">
          <div className="impact-eyebrow-row">
            <span className="impact-rule" aria-hidden="true" />
            <span className="eyebrow">What we focus on</span>
          </div>

          <h2>Built around what matters to your business.</h2>

          <p>
            We don&apos;t believe in impressive-looking numbers without context. We
            focus on the foundations that make digital work valuable: clarity,
            usability, visibility and measurable performance.
          </p>

          {/* Interactive sequence selector bar tying heading directly to the 4 focus pillars */}
          <div className="impact-tracker" role="tablist" aria-label="Focus Pillars Sequence">
            {IMPACT_PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Focus point ${pillar.number}: ${pillar.title}`}
                  onClick={() => setActiveIdx(idx)}
                  className={`impact-tracker-node ${isActive ? "active" : ""}`}
                >
                  <span>{pillar.number}</span>
                </button>
              );
            })}
            <div
              className="impact-tracker-progress"
              style={{ width: `${((activeIdx + 1) / IMPACT_PILLARS.length) * 100}%` }}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="impact-sequence">
          {/* Central subtle nexus axis on desktop */}
          <div className="impact-axis-crosshair" aria-hidden="true" />

          {IMPACT_PILLARS.map((item, idx) => {
            const isActive = activeIdx === idx;
            const isOffsetCol = idx % 2 === 1;

            return (
              <button
                key={item.number}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`impact-node ${isActive ? "active" : ""} ${
                  isOffsetCol ? "staggered" : ""
                }`}
              >
                <div className="impact-node-top">
                  <strong className="impact-num">{item.number}</strong>
                  <span className="impact-node-dot" aria-hidden="true" />
                </div>

                <span className="impact-title">{item.title}</span>

                <div className="impact-node-bar" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
