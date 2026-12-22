import Link from "next/link";
import { allNavItems, legalNavItems, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-8 lg:px-8">
        {/* On phones the two link lists sit side by side under this block. */}
        <div className="col-span-2 lg:col-span-1">
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">
            This independent website provides informational content about online
            language-learning options. It is not the official website of any provider mentioned.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            © {siteConfig.currentYear} {siteConfig.ownerName}. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="text-sm font-semibold text-slate-100">Explore</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            {allNavItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
        <nav aria-label="Legal navigation">
          <p className="text-sm font-semibold text-slate-100">Policies</p>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            {legalNavItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </footer>
  );
}
