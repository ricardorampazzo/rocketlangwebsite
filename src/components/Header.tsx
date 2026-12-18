import Link from "next/link";
import { DesktopNav } from "@/components/DesktopNav";
import { MobileNav } from "@/components/MobileNav";
import { allNavItems, languageNavItems, navItems, siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#fbfaf7]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md text-base font-semibold text-slate-950"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-700 text-sm font-bold text-white">
            LG
          </span>
          <span>{siteConfig.name}</span>
        </Link>
        <DesktopNav items={navItems} languageItems={languageNavItems} />
        <MobileNav items={allNavItems} />
      </div>
    </header>
  );
}
