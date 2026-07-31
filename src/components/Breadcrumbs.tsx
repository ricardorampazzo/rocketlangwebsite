import Link from "next/link";

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="px-4 pt-8 sm:px-6 lg:px-8">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 text-sm text-slate-600">
        <li>
          <Link href="/" className="hover:text-slate-950">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-medium text-slate-950">
          {current}
        </li>
      </ol>
    </nav>
  );
}
