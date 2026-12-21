"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isPresellPath } from "@/lib/presell";
import type { NavItem } from "@/types/content";

const linkClass = (active: boolean) =>
  `whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium ${
    active ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-white hover:text-slate-950"
  }`;

function LanguagesMenu({ items, pathname }: { items: NavItem[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = items.some((item) => item.href === pathname);

  useEffect(() => {
    if (!open) {
      return;
    }

    function closeOnOutsideClick(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="languages-menu"
        className={`inline-flex items-center gap-1 ${linkClass(active)}`}
        onClick={() => setOpen((value) => !value)}
      >
        Languages
        <span aria-hidden="true" className="text-xs">
          ▾
        </span>
      </button>
      {open ? (
        <div
          id="languages-menu"
          className="absolute left-0 top-full z-50 mt-2 grid min-w-44 gap-1 rounded-md border border-slate-200 bg-white p-1 shadow-lg"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                pathname === item.href
                  ? "bg-teal-700 text-white"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function DesktopNav({
  items,
  languageItems = [],
}: {
  items: NavItem[];
  languageItems?: NavItem[];
}) {
  const pathname = usePathname();
  const [first, ...rest] = items;

  // Ad presells show only the logo, so visitors are not pulled away from the page.
  if (isPresellPath(pathname)) {
    return null;
  }

  const renderLink = (item: NavItem) => {
    const active = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={linkClass(active)}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
      {first ? renderLink(first) : null}
      {languageItems.length > 0 ? (
        <LanguagesMenu items={languageItems} pathname={pathname} />
      ) : null}
      {rest.map(renderLink)}
    </nav>
  );
}
