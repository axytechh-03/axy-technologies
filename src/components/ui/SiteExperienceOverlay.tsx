"use client";

import React, { useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { BrandedPageLoader } from "@/components/ui/BrandedPageLoader";
import { EnquiryPopup } from "@/components/ui/EnquiryPopup";

/**
 * Coordinates the initial full-screen branded loading experience and the
 * automatic post-load 15–20s enquiry popup across public routes while
 * cleanly excluding private admin, login, and dashboard routes.
 */
export const SiteExperienceOverlay: React.FC = () => {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin") ?? false;

  const [isSiteReady, setIsSiteReady] = useState(false);

  const handleLoaderReady = useCallback(() => {
    setIsSiteReady(true);
  }, []);

  if (isAdminRoute) {
    return null;
  }

  return (
    <>
      <BrandedPageLoader onReady={handleLoaderReady} />
      <EnquiryPopup isSiteReady={isSiteReady} />
    </>
  );
};
