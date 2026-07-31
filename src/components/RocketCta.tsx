"use client";

import { useMemo } from "react";
import { getRocketRel, getRocketUrl, rocketConfig, type RocketCtaVariant } from "@/config/rocket";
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

export function RocketCta({
  variant,
  label,
  location,
}: {
  variant: RocketCtaVariant;
  label: string;
  location: string;
}) {
  const href = getRocketUrl(variant);
  const rel = getRocketRel(variant);
  const finalHref = useMemo(() => {
    if (!href || typeof window === "undefined" || !rocketConfig.affiliateMode) {
      return href;
    }

    return appendSessionUtm(href, getStoredUtm());
  }, [href]);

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
      location,
      utm_params: getStoredUtm(),
      clicked_at: new Date().toISOString(),
      affiliate_mode: rocketConfig.affiliateMode,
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
