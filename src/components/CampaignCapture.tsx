"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { persistSessionParams } from "@/lib/campaign";

/**
 * Saves the entry parameters (utm_*, cc and cmp) for the browsing session so that affiliate
 * links on later pages can still carry the campaign tracking ID. Renders nothing.
 */
export function CampaignCapture() {
  const pathname = usePathname();

  useEffect(() => {
    persistSessionParams();
  }, [pathname]);

  return null;
}
