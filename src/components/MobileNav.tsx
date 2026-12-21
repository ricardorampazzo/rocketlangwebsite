"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isPresellPath } from "@/lib/presell";
import type { NavItem } from "@/types/content";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Ad presells show only the logo, so visitors are not pulled away from the page.
  if (isPresellPath(pathname)) {
    return null;
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true" className="text-xl">
          {open ? "x" : "="}
        </span>
      </button>
      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute left-0 right-0 top-[73px] border-b border-slate-200 bg-[#fbfaf7] px-4 py-4 shadow-lg"
        >
          <div className="mx-auto grid max-w-7xl gap-2">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-3 text-base font-medium ${
                    active ? "bg-teal-700 text-white" : "bg-white text-slate-800"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
