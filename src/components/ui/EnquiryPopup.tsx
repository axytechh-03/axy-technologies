"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

const POPUP_SESSION_KEY = "axy_enquiry_popup_shown";
const SUBMITTED_SESSION_KEY = "axy_enquiry_submitted";
const ACTIVE_DELAY_MS = 18000; // ~18 seconds of active visible usage after site is ready
export const OPEN_ENQUIRY_POPUP_EVENT = "axy:open-enquiry-popup";

export function openEnquiryPopup(service?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ service?: string }>(OPEN_ENQUIRY_POPUP_EVENT, {
      detail: { service },
    })
  );
}

interface EnquiryPopupProps {
  isSiteReady: boolean;
}

export const EnquiryPopup: React.FC<EnquiryPopupProps> = ({ isSiteReady }) => {
  const pathname = usePathname();
  const prefersReducedMotion = useSafeReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>("");
  const [preselectNonce, setPreselectNonce] = useState<number>(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const activeElapsedRef = useRef<number>(0);

  const isExcludedRoute = pathname?.startsWith("/admin") ?? false;

  const closeModal = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(POPUP_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Open popup programmatically (e.g., from service CTAs) with optional preselected service
  useEffect(() => {
    if (isExcludedRoute) return;

    const handleOpenRequest = (event: Event) => {
      const customEvent = event as CustomEvent<{ service?: string }>;
      const requestedService = customEvent.detail?.service;

      if (!isOpen) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
      }

      if (requestedService) {
        setPreselectedService(requestedService);
        setPreselectNonce((n) => n + 1);
      }

      try {
        sessionStorage.setItem(POPUP_SESSION_KEY, "1");
      } catch {
        // Ignore storage restrictions
      }

      setIsOpen(true);
    };

    window.addEventListener(OPEN_ENQUIRY_POPUP_EVENT, handleOpenRequest);
    return () => {
      window.removeEventListener(OPEN_ENQUIRY_POPUP_EVENT, handleOpenRequest);
    };
  }, [isExcludedRoute, isOpen]);

  // Track active visible browsing time without resetting across client navigations
  useEffect(() => {
    if (!isSiteReady || isExcludedRoute || isOpen) return;

    try {
      if (
        sessionStorage.getItem(POPUP_SESSION_KEY) === "1" ||
        sessionStorage.getItem(SUBMITTED_SESSION_KEY) === "1"
      ) {
        return;
      }
    } catch {
      // Ignore storage restrictions
    }

    const tickMs = 500;
    const interval = setInterval(() => {
      if (document.visibilityState !== "visible") return;

      // Double-check session flags inside tick
      try {
        if (
          sessionStorage.getItem(POPUP_SESSION_KEY) === "1" ||
          sessionStorage.getItem(SUBMITTED_SESSION_KEY) === "1"
        ) {
          clearInterval(interval);
          return;
        }
      } catch {
        // Ignore
      }

      activeElapsedRef.current += tickMs;

      if (activeElapsedRef.current >= ACTIVE_DELAY_MS) {
        // Do not interrupt if visitor is currently typing inside the bottom inline contact form
        const activeEl = document.activeElement;
        const inlineForm = document.getElementById("contactForm");
        if (inlineForm && activeEl && inlineForm.contains(activeEl)) {
          return;
        }

        clearInterval(interval);
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        try {
          sessionStorage.setItem(POPUP_SESSION_KEY, "1");
        } catch {
          // Ignore
        }
        setIsOpen(true);
      }
    }, tickMs);

    return () => clearInterval(interval);
  }, [isSiteReady, isExcludedRoute, isOpen]);

  // Body scroll lock, initial focus placement, Escape key, and Tab focus trap
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus safely inside modal once mounted
    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      // Restore focus to previously focused control on close
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, closeModal]);

  if (isExcludedRoute) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="axy-enquiry-popup-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9990] flex items-center justify-center p-3 sm:p-6 bg-[#070B19]/75 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
          aria-hidden="false"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-enquiry-title"
            aria-describedby="popup-enquiry-desc"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 8 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="axy-enquiry-modal relative w-full max-w-[540px] max-h-[90dvh] overflow-y-auto rounded-[22px] bg-[#0B1024] border border-[#91aaff33] shadow-[0_28px_80px_rgba(4,7,18,0.75)] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Electric Blue to Violet Aura Accent Hairline */}
            <div
              className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#4169F5] to-[#9163F5] shrink-0"
              aria-hidden="true"
            />

            {/* Sticky Modal Header with Accessible Close Button */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-7 sm:pt-6 bg-[#0B1024]/95 backdrop-blur-md border-b border-white/[0.08]">
              <div className="min-w-0">
                <span className="inline-block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#9eb7ff] mb-1.5">
                  Have a project in mind?
                </span>
                <h2
                  id="popup-enquiry-title"
                  className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-white leading-tight m-0"
                >
                  Let&apos;s make your next move meaningful.
                </h2>
                <p
                  id="popup-enquiry-desc"
                  className="text-xs sm:text-[13px] text-[#a7b3ca] leading-relaxed mt-1.5 mb-0"
                >
                  Tell us a little about your business and what you&apos;re looking to achieve.
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close enquiry popup"
                className="shrink-0 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 text-[#c8d4eb] hover:text-white flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3563f5]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Reusable Enquiry Form */}
            <div className="p-5 sm:p-7">
              <EnquiryForm
                key={`popup-form-${preselectNonce}`}
                idPrefix="popup-"
                formId="popupContactForm"
                compact
                preselectedService={preselectedService}
                preselectNonce={preselectNonce}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
