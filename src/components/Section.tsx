export function Section({
  id,
  eyebrow,
  title,
  children,
  tone = "light",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  tone?: "light" | "white" | "mint";
}) {
  const toneClass =
    tone === "white" ? "bg-white" : tone === "mint" ? "bg-[#e8f4ef]" : "bg-[#fbfaf7]";

  return (
    <section id={id} className={`${toneClass} scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8`}>
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
