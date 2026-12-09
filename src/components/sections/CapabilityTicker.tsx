import React from "react";
import { TRUST_WORDS } from "@/data/siteData";

export const CapabilityTicker: React.FC = () => {
  return (
    <div
      className="trust-strip overflow-hidden w-full"
      aria-label="AXY Technologies Core Capabilities"
    >
      <div className="wrap flex items-center justify-between gap-4 sm:gap-8 flex-wrap md:flex-nowrap">
        <div className="trust-label shrink-0 flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3563f5]" aria-hidden="true" />
          <span>One connected digital partner</span>
        </div>

        {/* Continuous ticker marquee with subtle horizontal mask */}
        <div className="ticker-viewport overflow-hidden min-w-0 w-full md:flex-1 relative py-1">
          <div className="ticker-track flex items-center gap-8 sm:gap-10">
            {TRUST_WORDS.map((word, idx) => (
              <React.Fragment key={`w1-${idx}`}>
                <span className="trust-word">{word}</span>
                <span className="ticker-sep" aria-hidden="true">
                  ◆
                </span>
              </React.Fragment>
            ))}
            {TRUST_WORDS.map((word, idx) => (
              <React.Fragment key={`w2-${idx}`}>
                <span className="trust-word">{word}</span>
                <span className="ticker-sep" aria-hidden="true">
                  ◆
                </span>
              </React.Fragment>
            ))}
            {TRUST_WORDS.map((word, idx) => (
              <React.Fragment key={`w3-${idx}`}>
                <span className="trust-word">{word}</span>
                <span className="ticker-sep" aria-hidden="true">
                  ◆
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
