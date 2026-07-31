import type { RocketLanguagesContent } from "@/types/content";

export function ProductQuickSummary({ summary }: { summary: RocketLanguagesContent["quickSummary"] }) {
  return (
    <aside className="rounded-lg border border-teal-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-950">{summary.heading}</h2>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        {summary.rows.map((row) => (
          <div key={row.label} className="rounded-lg bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              {row.label}
            </dt>
            <dd className="mt-2 text-sm font-semibold text-slate-950">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm leading-6 text-slate-600">{summary.footer}</p>
    </aside>
  );
}
