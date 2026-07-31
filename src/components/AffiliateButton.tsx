"use client";

import { useMemo } from "react";
import { affiliateConfig, getExternalRel, getRocketDestinationUrl } from "@/config/affiliate";
import type { AllowedCtaLabel } from "@/config/affiliate";
import { appendSessionUtm } from "@/lib/utm";

function getStoredUtm() {
  if (typeof window === "undefined") {
    return {};
  }

  const stored = window.sessionStorage.getItem("site_utm_params");
  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored) as Record<string, string>;
  } catch {
    return {};
  }
}

export function AffiliateButton({ label }: { label: AllowedCtaLabel }) {
  const href = getRocketDestinationUrl();
  const rel = getExternalRel();
  const finalHref = useMemo(() => {
    if (!href || typeof window === "undefined") {
      return href;
    }

    return appendSessionUtm(href, getStoredUtm());
  }, [href]);

  if (!href) {
    return (
      <span className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600">
        Provider link pending confirmation
      </span>
    );
  }

  function handleClick() {
    if (typeof window === "undefined") {
      return;
    }

    const consent = window.localStorage.getItem("analytics_consent");
    const gtag = window.gtag;
    if (consent !== "accepted" || typeof gtag !== "function") {
      return;
    }

    gtag("event", "outbound_provider_click", {
      page: window.location.pathname,
      button_text: label,
      destination: finalHref,
      utm_params: getStoredUtm(),
      clicked_at: new Date().toISOString(),
      affiliate_mode: affiliateConfig.affiliateMode,
    });
  }

  return (
    <a
      href={finalHref}
      target="_blank"
      rel={rel}
      onClick={handleClick}
      className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800"
    >
      {label}
    </a>
  );
}
