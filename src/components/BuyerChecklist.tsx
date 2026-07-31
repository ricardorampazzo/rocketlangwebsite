export function BuyerChecklist({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800">
          {item}
        </li>
      ))}
    </ul>
  );
}
