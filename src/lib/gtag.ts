declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConsentChoice = "accepted" | "rejected";

export const CONSENT_STORAGE_KEY = "analytics_consent";

const CONSENT_SIGNALS = [
  "ad_storage",
  "ad_user_data",
  "ad_personalization",
  "analytics_storage",
] as const;

function consentState(value: "granted" | "denied") {
  return Object.fromEntries(CONSENT_SIGNALS.map((signal) => [signal, value]));
}

/**
 * Defines window.gtag. The Google tag only understands commands pushed as the `arguments`
 * object, so this must not be rewritten with rest parameters (an array is ignored).
 */
function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

function loadScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

let consentDefaultSet = false;
let consentGranted = false;
let adsStarted = false;
let analyticsStarted = false;

/** Consent Mode v2: everything starts as denied, before any tag is configured. */
function setConsentDefault() {
  ensureGtag();
  if (consentDefaultSet) {
    return;
  }

  consentDefaultSet = true;
  window.gtag?.("consent", "default", consentState("denied"));
}

function updateConsent(granted: boolean) {
  if (granted === consentGranted) {
    return;
  }

  consentGranted = granted;
  window.gtag?.("consent", "update", consentState(granted ? "granted" : "denied"));
}

/**
 * Loads the Google Ads tag right away, under the current consent state. Without consent it
 * sends cookieless pings only; cookies are used after the visitor accepts.
 */
function startGoogleAds(adsId: string) {
  if (!adsId || adsStarted) {
    return;
  }

  adsStarted = true;
  // Keeps the ad-click ID in internal links while cookies are denied, so a CTA click on a
  // second page can still be matched to the ad click.
  window.gtag?.("set", "url_passthrough", true);
  window.gtag?.("js", new Date());
  window.gtag?.("config", adsId);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(adsId)}`);
}

/** Analytics and Tag Manager are loaded only after the visitor accepts. */
function startAnalytics(gaId: string, gtmId: string) {
  if (analyticsStarted || (!gaId && !gtmId)) {
    return;
  }

  analyticsStarted = true;

  if (gaId) {
    if (!adsStarted) {
      window.gtag?.("js", new Date());
    }
    window.gtag?.("config", gaId, { anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }

  if (gtmId) {
    window.dataLayer?.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
  }
}

export interface GoogleTagIds {
  adsId: string;
  gaId: string;
  gtmId: string;
}

/**
 * Brings the Google tags in line with the visitor's consent choice. Call it on page load with
 * the stored choice (or null) and again whenever the visitor answers the banner.
 *
 * Order matters: consent default, then the consent update, then the tag configuration.
 */
export function syncGoogleTags(ids: GoogleTagIds, choice: ConsentChoice | null) {
  const accepted = choice === "accepted";
  if (!ids.adsId && !accepted && !consentDefaultSet) {
    return;
  }

  setConsentDefault();
  if (choice) {
    updateConsent(accepted);
  }
  startGoogleAds(ids.adsId);
  if (accepted) {
    startAnalytics(ids.gaId, ids.gtmId);
  }
}
