import { appendSessionUtm } from "@/lib/utm";

const UTM_STORAGE_KEY = "site_utm_params";
const CAMPAIGN_STORAGE_KEY = "site_campaign_params";
const PLACEMENT_STORAGE_KEY = "site_cta_placement";
const SESSION_CHANGE_EVENT = "site-session-params-change";

/** ClickBank accepts at most 24 letters and digits in a tracking ID. */
const TID_MAX_LENGTH = 24;

export interface CampaignParams {
  /** Two-letter country code from the `cc` entry parameter, upper case. */
  cc: string;
  /** Campaign label from the `cmp` entry parameter, lower-case letters and digits. */
  cmp: string;
  /** Ad-network click ID from the entry URL (Google: gclid, or gbraid / wbraid). */
  clickId: string;
}

export interface SessionParams {
  utm: Record<string, string>;
  campaign: CampaignParams;
  /**
   * Page block whose in-page button the visitor used before leaving, e.g. "features".
   * Sent on the affiliate link as `ad`. Empty when none.
   */
  placement: string;
  /**
   * Page variant sent as `creative`, e.g. "try-spanish" on the ad presells. When empty,
   * `creative` falls back to utm_content.
   */
  creative?: string;
}

const emptySession: SessionParams = {
  utm: {},
  campaign: { cc: "", cmp: "", clickId: "" },
  placement: "",
};

/** Google Ads click-ID parameters, in order of preference. */
const CLICK_ID_PARAMS = ["gclid", "gbraid", "wbraid"];

/** Kept in memory too, in case session storage is unavailable. */
let memoryPlacement = "";

export function sanitizePlacement(value: string) {
  return value.replace(/[^a-zA-Z0-9-]/g, "").toLowerCase().slice(0, 32);
}

/**
 * Records which page block sent the visitor on, e.g. "features" for the button after the
 * feature cards. Affiliate links rendered on the page update to carry it as `ad=<placement>`.
 */
export function setCtaPlacement(placement: string) {
  memoryPlacement = sanitizePlacement(placement);
  try {
    window.sessionStorage.setItem(PLACEMENT_STORAGE_KEY, memoryPlacement);
  } catch {
    // Storage unavailable: the in-memory value still applies on this page.
  }
  window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
}

/** Lets components re-read the session parameters when the placement changes. */
export function subscribeToSessionParams(onChange: () => void) {
  window.addEventListener(SESSION_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(SESSION_CHANGE_EVENT, onChange);
}

function readPlacement() {
  try {
    return sanitizePlacement(window.sessionStorage.getItem(PLACEMENT_STORAGE_KEY) || memoryPlacement);
  } catch {
    return memoryPlacement;
  }
}

export function sanitizeCountry(value: string) {
  const letters = value.replace(/[^a-zA-Z]/g, "").toUpperCase();
  return letters.length === 2 ? letters : "";
}

/** Click IDs are letters, digits, "-" and "_"; ClickBank keeps up to 256 characters. */
export function sanitizeClickId(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 256);
}

/**
 * ClickBank tracking-parameter values accept letters, digits, space, "_", "-" and "+".
 * Anything else is removed, and the value is cut to the parameter's maximum length.
 */
export function sanitizeClickBankValue(value: string, maxLength: number) {
  return value.replace(/[^a-zA-Z0-9 _+-]/g, "").trim().slice(0, maxLength);
}

export function sanitizeCampaign(value: string) {
  return value.replace(/[^a-zA-Z0-9]/g, "").toLowerCase().slice(0, TID_MAX_LENGTH);
}

/**
 * Builds the ClickBank tid as <language><country><campaign>, e.g. "esUSgen" or "frCAbest".
 * Only letters and digits, at most 24 characters. Missing parts are simply left out.
 */
export function buildTid(languageCode: string, campaign: CampaignParams) {
  return `${languageCode}${sanitizeCountry(campaign.cc)}${sanitizeCampaign(campaign.cmp)}`
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, TID_MAX_LENGTH);
}

function readStored<T>(key: string, fallback: T): T {
  try {
    const stored = window.sessionStorage.getItem(key);
    return stored ? ({ ...fallback, ...(JSON.parse(stored) as T) } as T) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Reads UTM and campaign parameters for this visit. Values in the current URL win over the
 * ones saved earlier in the session, so the landing page works before anything is stored.
 */
export function readSessionParams(): SessionParams {
  if (typeof window === "undefined") {
    return emptySession;
  }

  const utm = readStored<Record<string, string>>(UTM_STORAGE_KEY, {});
  const campaign = readStored<CampaignParams>(CAMPAIGN_STORAGE_KEY, emptySession.campaign);
  const params = new URLSearchParams(window.location.search);

  params.forEach((value, key) => {
    if (key.startsWith("utm_") && value) {
      utm[key] = value;
    }
  });

  const cc = sanitizeCountry(params.get("cc") || "");
  const cmp = sanitizeCampaign(params.get("cmp") || "");
  const clickIdParam = CLICK_ID_PARAMS.find((name) => params.get(name));
  const clickId = clickIdParam ? sanitizeClickId(params.get(clickIdParam) || "") : "";

  return {
    utm,
    campaign: {
      cc: cc || sanitizeCountry(campaign.cc),
      cmp: cmp || sanitizeCampaign(campaign.cmp),
      clickId: clickId || sanitizeClickId(campaign.clickId || ""),
    },
    placement: readPlacement(),
  };
}

/** Saves the current visit's parameters so they survive navigation to other pages. */
export function persistSessionParams() {
  if (typeof window === "undefined") {
    return;
  }

  const { utm, campaign } = readSessionParams();

  try {
    if (Object.keys(utm).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
    }
    if (campaign.cc || campaign.cmp || campaign.clickId) {
      window.sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(campaign));
    }
  } catch {
    // Storage can be unavailable (private mode, blocked storage). The link still works.
  }
}

/**
 * ClickBank affiliate tracking parameters, built from the session. Empty values are left
 * out. They show in ClickBank's Sales Analytics and Transaction Detail reports.
 *
 * - traffic_source: utm_source, or "googleAds" when the visit came with a Google click ID
 * - campaign: the `cmp` entry parameter, or utm_campaign
 * - creative: the page variant (e.g. "try-spanish") or, without one, utm_content
 * - ad: the page block the visitor used before leaving (e.g. "features")
 * - extclid: the Google click ID (gclid, gbraid or wbraid)
 */
export function buildClickBankParams(session: SessionParams): Record<string, string> {
  const source = session.utm.utm_source || (session.campaign.clickId ? "googleAds" : "");
  const values: Record<string, string> = {
    traffic_source: sanitizeClickBankValue(source, 100),
    campaign: sanitizeClickBankValue(session.campaign.cmp || session.utm.utm_campaign || "", 100),
    creative: sanitizeClickBankValue(session.creative || session.utm.utm_content || "", 150),
    ad: sanitizeClickBankValue(session.placement, 150),
    extclid: sanitizeClickId(session.campaign.clickId),
  };

  return Object.fromEntries(Object.entries(values).filter(([, value]) => value));
}

/**
 * Adds the session UTM parameters, the ClickBank tid and the ClickBank tracking parameters
 * to an affiliate link.
 */
export function buildAffiliateHref(destination: string, session: SessionParams, tid: string) {
  if (!destination) {
    return "";
  }

  try {
    const url = new URL(appendSessionUtm(destination, session.utm));
    if (tid) {
      url.searchParams.set("tid", tid);
    }
    for (const [name, value] of Object.entries(buildClickBankParams(session))) {
      url.searchParams.set(name, value);
    }
    return url.toString();
  } catch {
    return destination;
  }
}
