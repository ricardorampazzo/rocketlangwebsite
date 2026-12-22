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
import { buildAffiliateHref, buildTid, emptySession, readSessionParams } from "@/lib/campaign";
import type { SessionParams } from "@/lib/campaign";
import { CONSENT_STORAGE_KEY } from "@/lib/gtag";
import type { CourseLanguage } from "@/types/content";

// The session parameters do not change while the page is open.
const subscribeToNothing = () => () => {};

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
   * Position of the button on the page, sent as `ad`: "hero", "mid", "final" or "sticky"
   * (or another short lower-case name). Required so every affiliate link can be told apart.
   */
  placement: string;
  /** Page the button is on, sent as `creative`: "guide-spanish", "try-spanish", "home"... */
  creative: string;
  /** Replaces the default button classes. */
  className?: string;
}) {
  const href = getRocketUrl(variant, language);
  const rel = getRocketRel(variant);
  const isAffiliateLink = Boolean(getAffiliateUrl(variant, language));
  const tidCode = language ? languageLinks[language].tidCode : "";

  function hrefFor(session: SessionParams) {
    if (!isAffiliateLink) {
      return href;
    }
    const withButton = { ...session, placement, creative };
    return buildAffiliateHref(href, withButton, buildTid(tidCode, withButton.campaign));
  }

  // The static HTML already carries what does not depend on the visit: the language part of
  // the tid, creative (page) and ad (button position). In the browser the link also gets the
  // visit's UTM parameters, country and campaign (tid), traffic source and click ID.
  const finalHref = useSyncExternalStore(
    subscribeToNothing,
    () => hrefFor(readSessionParams()),
    () => hrefFor(emptySession),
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
      placement,
      creative,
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
