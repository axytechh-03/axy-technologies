"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/visuals/BrandLogo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/data/siteData";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { cn } from "@/lib/utils";

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const sectionIds = ["home", "about", "services", "engine", "process", "work", "contact"];
  const { activeId, isScrolled } = useScrollSpy(sectionIds, 95);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        closeMobileMenu();
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className={cn("site-header", isScrolled && "scrolled")} id="header">
      <div className="wrap header-pill-shell">
        <div className={cn("header-pill", isScrolled && "is-scrolled")}>
          <BrandLogo onClick={closeMobileMenu} />

          {/* Desktop Navigation */}
          <nav
            className="nav-links"
            id="navLinks"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeId === targetId;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn("nav-item-link", isActive && "active")}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 400, damping: 32 }
                      }
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="nav-cta-wrapper">
            <Button
              variant="primary"
              href="#contact"
              className="nav-cta"
              onClick={closeMobileMenu}
            >
              Let&apos;s Talk
            </Button>
          </div>

          {/* Mobile / Tablet Drawer Toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileMenu"
            onClick={toggleMobileMenu}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 45, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="grid place-items-center"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 45, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -45, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                  className="grid place-items-center"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Touch-First Floating Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobileMenu"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mobile-menu-pane"
            >
              <nav className="mobile-nav-grid" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, idx) => {
                  const targetId = link.href.replace("#", "");
                  const isActive = activeId === targetId;

                  return (
                    <motion.div
                      key={link.href}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: prefersReducedMotion ? 0 : idx * 0.03 }}
                    >
                      <Link
                        href={link.href}
                        className={cn("mobile-nav-link", isActive && "active")}
                        onClick={closeMobileMenu}
                      >
                        <span className="mobile-nav-dot" aria-hidden="true" />
                        <span className="flex-1">{link.label}</span>
                        <span className="arrow text-xs text-[#8eaaff]" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mobile-drawer-foot">
                <Button
                  variant="primary"
                  href="#contact"
                  className="w-full justify-center py-3 text-sm font-semibold"
                  onClick={closeMobileMenu}
                >
                  Let&apos;s Talk
                </Button>
                <a
                  href="mailto:axy.techh@gmail.com"
                  className="mobile-drawer-mail"
                >
                  axy.techh@gmail.com
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
