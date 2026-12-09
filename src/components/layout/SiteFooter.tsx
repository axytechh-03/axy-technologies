"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { BrandLogo } from "@/components/visuals/BrandLogo";
import { AXY_EASE, AXY_VIEWPORT } from "@/lib/motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

export const SiteFooter: React.FC = () => {
  const [year, setYear] = useState<number>(2025);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  return (
    <motion.footer
      className="footer"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={AXY_VIEWPORT}
      transition={{ duration: 0.45, ease: AXY_EASE }}
    >
      <div className="wrap footer-inner">
        <div className="footer-brand-col">
          <BrandLogo />
          <small>
            © {year} AXY Technologies. Built with intention.
          </small>
        </div>

        <div className="footer-nav-col">
          <span className="footer-col-label">Navigation</span>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link href="#about">About</Link>
            <Link href="#services">Services</Link>
            <Link href="#engine">Deep Dive</Link>
            <Link href="#process">Process</Link>
            <Link href="#work">Our Work</Link>
            <Link href="#contact">Contact</Link>
          </nav>
        </div>

        <div className="footer-connect-col">
          <span className="footer-col-label">Connect</span>
          <div className="footer-contact-links">
            <a
              href="mailto:axy.techh@gmail.com"
              className="footer-contact-link"
            >
              axy.techh@gmail.com
            </a>
            <a
              href="https://www.instagram.com/axy_technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
              aria-label="AXY Technologies on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>@axy_technologies</span>
            </a>
          </div>
          <Link href="#home" className="footer-top-link">
            Back to top ↑
          </Link>
        </div>
      </div>
    </motion.footer>
  );
};
