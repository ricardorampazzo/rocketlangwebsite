"use client";

import { setCtaPlacement } from "@/lib/campaign";

/**
 * In-page button that scrolls to the levels and pricing table. It also records which block
 * the visitor came from, so the affiliate link they click next carries `ad=<placement>`.
 */
export function PricingJumpLink({
  href,
  label,
  placement,
}: {
  href: string;
  label: string;
  placement: string;
}) {
  return (
    <a
      href={href}
      onClick={() => setCtaPlacement(placement)}
      className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 hover:border-slate-400"
    >
      {label}
    </a>
  );
}
