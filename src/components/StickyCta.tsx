"use client";

import { useEffect, useState } from "react";
import { RocketCta } from "@/components/RocketCta";
import type { CourseLanguage } from "@/types/content";

const MOBILE_QUERY = "(max-width: 767px)";
const DISMISS_KEY = "sticky_cta_dismissed";
const COOKIE_BANNER_SELECTOR = 'section[aria-label="Cookie consent"]';

/**
 * Bottom bar with the main affiliate button, phones only (< 768 px).
 *
 * Shown once the hero button has scrolled out of view, hidden again once the final call to
 * action comes into view, and never while the cookie banner is open. The visitor can close it
 * for the rest of the session. Its link carries `ad=sticky`.
 */
export function StickyCta({
  heroAnchorId,
  finalAnchorId,
  language,
  label,
  location,
  creative,
}: {
  /** Element around the hero button. */
  heroAnchorId: string;
  /** Element around the final call to action. */
  finalAnchorId: string;
  language: CourseLanguage;
  label: string;
  location: string;
  /** Page sent as `creative`, e.g. "guide-spanish" or "try-spanish". */
  creative: string;
}) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Storage unavailable: the bar can still be closed for this page view.
    }
  }, []);

  useEffect(() => {
    if (dismissed) {
      setVisible(false);
      return;
    }

    const mobile = window.matchMedia(MOBILE_QUERY);
    let frame = 0;

    function update() {
      frame = 0;
      const hero = document.getElementById(heroAnchorId);
      const final = document.getElementById(finalAnchorId);
      const heroGone = hero ? hero.getBoundingClientRect().bottom < 0 : false;
      const finalReached = final ? final.getBoundingClientRect().top < window.innerHeight : false;
      const bannerOpen = Boolean(document.querySelector(COOKIE_BANNER_SELECTOR));
      setVisible(mobile.matches && heroGone && !finalReached && !bannerOpen);
    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    // The cookie banner is added and removed by another component: watch for it.
    const bannerWatcher = new MutationObserver(schedule);
    bannerWatcher.observe(document.body, { childList: true });

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mobile.addEventListener("change", schedule);
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      bannerWatcher.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", schedule);
    };
  }, [dismissed, heroAnchorId, finalAnchorId]);

  // Lets the fixed "Cookie settings" button move above the bar instead of under it.
  useEffect(() => {
    document.documentElement.dataset.stickyCta = visible ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.stickyCta;
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  function close() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore: closed for this page view only.
    }
  }

  return (
    <div
      role="region"
      aria-label="Free trial shortcut"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur md:hidden"
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <RocketCta
            variant="free-trial"
            language={language}
            label={label}
            location={location}
            placement="sticky"
            creative={creative}
            className="flex min-h-11 w-full items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-teal-800"
          />
          <p className="mt-1 text-center text-[11px] leading-4 text-slate-600">
            Affiliate link · No card needed
          </p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close this bar"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-slate-300 bg-white text-lg leading-none text-slate-700"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
