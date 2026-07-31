import type { OfficialSource } from "@/types/content";

export function SourceList({ intro, sources }: { intro: string; sources: OfficialSource[] }) {
  return (
    <div>
      <p className="max-w-3xl text-sm leading-6 text-slate-700">{intro}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {sources.map((source) => (
          <article key={source.id} className="rounded-lg border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-slate-950">{source.title}</h3>
            <p className="mt-2 text-sm text-slate-600">Verified at: {source.verifiedAt}</p>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              Open official source
            </a>
            <p className="mt-4 text-sm font-semibold text-slate-900">Supports:</p>
            <ul className="mt-2 grid gap-2 text-sm leading-6 text-slate-700">
              {source.supports.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
