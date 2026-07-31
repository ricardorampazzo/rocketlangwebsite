import type { FaqItem } from "@/types/content";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article key={item.question} className="rounded-lg border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-semibold text-slate-950">{item.question}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
        </article>
      ))}
    </div>
  );
}
