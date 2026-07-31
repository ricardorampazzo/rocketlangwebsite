"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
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

function enableAnalytics(gaId: string, gtmId: string) {
  window.dataLayer = window.dataLayer || [];

  if (gaId) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }

  if (gtmId) {
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
  }
}

function storeUtmParams() {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  params.forEach((value, key) => {
    if (key.startsWith("utm_")) {
      utm[key] = value;
    }
  });

  if (Object.keys(utm).length > 0) {
    window.sessionStorage.setItem("site_utm_params", JSON.stringify(utm));
  }
}

export function CookieConsent({ gaId, gtmId }: { gaId: string; gtmId: string }) {
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    storeUtmParams();
    const stored = window.localStorage.getItem("analytics_consent");
    setChoice(stored);
    if (stored === "accepted") {
      enableAnalytics(gaId, gtmId);
    }
  }, [gaId, gtmId]);

  function choose(value: "accepted" | "rejected") {
    window.localStorage.setItem("analytics_consent", value);
    setChoice(value);
    if (value === "accepted") {
      enableAnalytics(gaId, gtmId);
    }
  }

  return (
    <>
      {choice ? (
        <button
          type="button"
          className="fixed bottom-4 left-4 z-40 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow"
          onClick={() => {
            window.localStorage.removeItem("analytics_consent");
            setChoice(null);
          }}
        >
          Cookie settings
        </button>
      ) : (
        <section
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-50 rounded-lg border border-slate-200 bg-white p-4 shadow-xl sm:left-auto sm:max-w-md"
        >
          <p className="text-sm font-semibold text-slate-950">Analytics consent</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            This site can use optional analytics to understand aggregate page usage. Analytics
            scripts are loaded only after you accept.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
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
