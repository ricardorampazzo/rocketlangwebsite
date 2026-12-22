"use client";

import { useSyncExternalStore } from "react";
import {
  getAdsConversionTarget,
  getAffiliateUrl,
  getRocketRel,
  getRocketUrl,
  languageLinks,
  rocketConfig,
  type RocketCtaVariant,
} from "@/config/rocket";
import {
  buildAffiliateHref,
  buildTid,
  readSessionParams,
  subscribeToSessionParams,
} from "@/lib/campaign";
import { CONSENT_STORAGE_KEY } from "@/lib/gtag";
import type { CourseLanguage } from "@/types/content";

export function RocketCta({
  variant,
  label,
  location,
  language,
  placement,
  creative,
  className,
}: {
  variant: RocketCtaVariant;
  label: string;
  location: string;
  language?: CourseLanguage;
  /**
   * Fixed position sent as `ad` (e.g. "sticky"). Without it, `ad` is the block the visitor
   * used before leaving, if any (e.g. "features").
   */
  placement?: string;
  /** Page variant sent as `creative` (e.g. "try-spanish"). Without it, utm_content is used. */
  creative?: string;
  /** Replaces the default button classes. */
  className?: string;
}) {
  const href = getRocketUrl(variant, language);
  const rel = getRocketRel(variant);
  const isAffiliateLink = Boolean(getAffiliateUrl(variant, language));
  const tidCode = language ? languageLinks[language].tidCode : "";

  // The server renders the plain link. In the browser the affiliate link also gets the session
  // UTM parameters, the ClickBank tid (<language><country><campaign>) and the placement (ad).
  const finalHref = useSyncExternalStore(
    subscribeToSessionParams,
    () => {
      if (!isAffiliateLink) {
        return href;
      }

      const stored = readSessionParams();
      const session = {
        ...stored,
        ...(placement ? { placement } : {}),
        ...(creative ? { creative } : {}),
      };
      return buildAffiliateHref(href, session, buildTid(tidCode, session.campaign));
    },
    () => href,
  );

  function handleClick() {
    const gtag = window.gtag;
    if (typeof gtag !== "function") {
      return;
    }

    // Google Ads conversion. It is sent whatever the consent choice: Consent Mode decides
    // whether the ping may use cookies. The refund-policy link is not an offer click.
    const conversionTarget = getAdsConversionTarget();
    if (conversionTarget && variant !== "refund") {
      gtag("event", "conversion", { send_to: conversionTarget });
    }

    const consent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (consent !== "accepted" || !rocketConfig.gaId) {
      return;
    }

    gtag("event", "outbound_provider_click", {
      send_to: rocketConfig.gaId,
      page: window.location.pathname,
      button_text: label,
      destination: finalHref,
      location,
      utm_params: readSessionParams().utm,
      placement: placement || readSessionParams().placement,
      creative: creative || undefined,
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
      onAuxClick={(event) => {
        if (event.button === 1) {
          handleClick();
        }
      }}
      className={
        className ??
        "inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-teal-800"
      }
    >
      {label}
    </a>
  );
}
