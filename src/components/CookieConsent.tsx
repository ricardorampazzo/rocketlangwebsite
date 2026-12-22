"use client";

import { useEffect, useState } from "react";
import { CONSENT_STORAGE_KEY, syncGoogleTags, type ConsentChoice } from "@/lib/gtag";

function readStoredChoice(): ConsentChoice | null {
  const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return stored === "accepted" || stored === "rejected" ? stored : null;
}

export function CookieConsent({
  gaId,
  gtmId,
  adsId,
}: {
  gaId: string;
  gtmId: string;
  adsId: string;
}) {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStoredChoice();
    setChoice(stored);
    setReady(true);
    // With Google Ads configured the tag loads now, under Consent Mode defaults of "denied".
    // Analytics and Tag Manager still wait for an explicit accept.
    syncGoogleTags({ adsId, gaId, gtmId }, stored);
  }, [adsId, gaId, gtmId]);

  function choose(value: ConsentChoice) {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    setChoice(value);
    syncGoogleTags({ adsId, gaId, gtmId }, value);
  }

  if (!ready) {
    return null;
  }

  return (
    <>
      {choice ? (
        <button
          type="button"
          className="cookie-settings-button fixed bottom-4 left-4 z-40 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow"
          onClick={() => {
            window.localStorage.removeItem(CONSENT_STORAGE_KEY);
            setChoice(null);
          }}
        >
          Cookie settings
        </button>
      ) : (
        <section
          aria-label="Cookie consent"
          className="fixed bottom-3 left-3 right-3 z-50 rounded-lg border border-slate-200 bg-white p-3 shadow-xl sm:bottom-4 sm:left-auto sm:right-4 sm:max-w-md sm:p-4"
        >
          <p className="text-sm font-semibold text-slate-950">
            {adsId ? "Cookie consent" : "Analytics consent"}
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-600 sm:mt-2 sm:text-sm sm:leading-6">
            {adsId
              ? "This site uses the Google tag to measure clicks from its ads and, optionally, aggregate page usage. Until you accept, it sets no advertising or analytics cookies."
              : "This site can use optional analytics to understand aggregate page usage. Analytics scripts are loaded only after you accept."}
          </p>
          <div className="mt-3 flex flex-wrap gap-3 sm:mt-4">
            <button
              type="button"
              className="rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
              onClick={() => choose("accepted")}
            >
              Accept
            </button>
            <button
              type="button"
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800"
              onClick={() => choose("rejected")}
            >
              Reject
            </button>
          </div>
        </section>
      )}
    </>
  );
}
