import type { FactualItem } from "@/types/content";

type OfficialFactCardProps = FactualItem;

export function OfficialFactCard({
  value,
  title,
  description,
  providerReported,
}: OfficialFactCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      {providerReported ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">
          Reported by Rocket Languages
        </p>
      ) : null}
      {value ? <p className="text-3xl font-semibold text-slate-950">{value}</p> : null}
      <h3 className={`${value ? "mt-3" : ""} text-xl font-semibold text-slate-950`}>{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}
