"use client";

import React from "react";
import Image from "next/image";

/**
 * Compact, domain-authentic micro-visual schematics for Section 03 (Our Services).
 * Designed to stay crisp, lightweight, and visually distinct without inflating card height.
 */
export const ServiceMicroVisual: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  if (serviceId === "website-development") {
    return (
      <div className="svc-micro svc-micro--web" aria-hidden="true">
        <div className="svc-micro-browser">
          <div className="svc-micro-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="svc-micro-lines">
            <span className="w-3/4 primary" />
            <span className="w-1/2" />
          </div>
        </div>
        <div className="svc-micro-phone">
          <span className="svc-micro-phone-bar" />
          <span className="svc-micro-phone-cta" />
        </div>
      </div>
    );
  }

  if (serviceId === "digital-marketing") {
    return (
      <div className="svc-micro svc-micro--mkt" aria-hidden="true">
        <div className="svc-micro-node">
          <span className="dot blue" />
          <span>Meta</span>
        </div>
        <span className="svc-micro-bridge" />
        <div className="svc-micro-node">
          <span className="dot violet" />
          <span>Google</span>
        </div>
        <span className="svc-micro-bridge" />
        <div className="svc-micro-bars">
          <i style={{ height: "12px" }} />
          <i style={{ height: "20px" }} />
          <i style={{ height: "28px" }} />
          <i style={{ height: "34px" }} />
        </div>
      </div>
    );
  }

  if (serviceId === "seo-optimization") {
    return (
      <div className="svc-micro svc-micro--seo" aria-hidden="true">
        <div className="svc-micro-search-bar">
          <span className="svc-micro-search-dot" />
          <span className="svc-micro-search-line" />
        </div>
        <div className="svc-micro-tree">
          <span className="root" />
          <div className="branches">
            <i />
            <i className="active" />
            <i />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="svc-micro svc-micro--brand" aria-hidden="true">
      <div className="svc-micro-mark">
        <Image
          src="/brand/axy-logo-mark.jpg"
          alt="Brand emblem"
          width={32}
          height={32}
          className="rounded-full object-cover"
        />
      </div>
      <div className="svc-micro-swatches">
        <span style={{ background: "#4169F5" }} />
        <span style={{ background: "#9163F5" }} />
        <span style={{ background: "#0B1024" }} />
        <span style={{ background: "#DDD6FF" }} />
      </div>
    </div>
  );
};
