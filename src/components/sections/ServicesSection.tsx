"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, TrendingUp, Search, Sparkles, ArrowUpRight } from "lucide-react";
import { SERVICES_OFFERINGS } from "@/data/siteData";
import { openEnquiryPopup } from "@/components/ui/EnquiryPopup";
import { ServiceMicroVisual } from "@/components/visuals/ServiceVisuals";
import { KineticLine } from "@/components/ui/MotionPrimitives";
import { AXY_EASE, AXY_VIEWPORT, cardRevealVariant, fadeUpVariant } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "website-development": <Code2 className="w-4 h-4" aria-hidden="true" />,
  "digital-marketing": <TrendingUp className="w-4 h-4" aria-hidden="true" />,
  "seo-optimization": <Search className="w-4 h-4" aria-hidden="true" />,
  "brand-creative": <Sparkles className="w-4 h-4" aria-hidden="true" />,
};

export const ServicesSection: React.FC = () => {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section id="services" className="section services-section">
      <div className="wrap">
        <motion.div
          className="svc-head-row"
          variants={prefersReducedMotion ? undefined : fadeUpVariant}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "visible"}
          viewport={AXY_VIEWPORT}
          transition={{ ease: AXY_EASE }}
        >
          <div className="svc-head-main">
            <span className="eyebrow">Our services</span>
            <h2>
              <KineticLine delay={0.04}>Digital solutions for</KineticLine>
              <KineticLine delay={0.12}>
                <span className="grad-text">every stage of growth.</span>
              </KineticLine>
            </h2>
          </div>

          <p className="svc-head-copy">
            From building your online presence to reaching the right audience, we bring
            development, marketing, search visibility and creative design together.
          </p>
        </motion.div>

        <div className="svc-compact-grid">
          {SERVICES_OFFERINGS.map((service, index) => (
            <motion.article
              key={service.id}
              data-service-id={service.id}
              className="svc-card"
              variants={prefersReducedMotion ? undefined : cardRevealVariant}
              custom={index}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView={prefersReducedMotion ? undefined : "visible"}
              viewport={AXY_VIEWPORT}
            >
              <div className="svc-card-inner">
                <div className="svc-top-strip">
                  <div className="svc-id-group">
                    <span className="svc-icon-box">{SERVICE_ICONS[service.id]}</span>
                    {service.badge && (
                      <span className="svc-badge-tag">Core</span>
                    )}
                  </div>

                  <ServiceMicroVisual serviceId={service.id} />
                </div>

                <h3 className="svc-title">{service.title}</h3>
                <p className="svc-desc svc-desc-desktop">{service.description}</p>
                <p className="svc-desc svc-desc-mobile">{service.mobileDescription}</p>

                <ul className="svc-cap-pills">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="svc-cap-pill">
                      {cap}
                    </li>
                  ))}
                </ul>

                <div className="svc-cta-row">
                  <button
                    type="button"
                    className="svc-cta-btn"
                    data-enquiry-service={service.enquiryService}
                    onClick={() => openEnquiryPopup(service.enquiryService)}
                  >
                    <span>{service.ctaLabel}</span>
                    <span className="svc-cta-arrow" aria-hidden="true">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
