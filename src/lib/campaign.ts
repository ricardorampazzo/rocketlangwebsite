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
}

export interface SessionParams {
  utm: Record<string, string>;
  campaign: CampaignParams;
  /**
   * Page block whose in-page button the visitor used before leaving, e.g. "features".
   * Sent on the affiliate link as `ad`. Empty when none.
   */
  placement: string;
}

const emptySession: SessionParams = { utm: {}, campaign: { cc: "", cmp: "" }, placement: "" };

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

  return {
    utm,
    campaign: { cc: cc || sanitizeCountry(campaign.cc), cmp: cmp || sanitizeCampaign(campaign.cmp) },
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
    if (campaign.cc || campaign.cmp) {
      window.sessionStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(campaign));
    }
  } catch {
    // Storage can be unavailable (private mode, blocked storage). The link still works.
  }
}

/**
 * Adds the session UTM parameters, the ClickBank tid and, when set, the placement (`ad`) to
 * an affiliate link.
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
    if (session.placement) {
      url.searchParams.set("ad", session.placement);
    }
    return url.toString();
  } catch {
    return destination;
  }
}
