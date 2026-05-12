import { Filter, Search } from "lucide-react";

export function SearchFilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4">
      <div className="relative min-w-72 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          className="w-full rounded-lg border bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none ring-primary/30 focus:ring"
          placeholder="Anfragen, Firmen oder Kontakte suchen..."
        />
      </div>

      <select className="rounded-lg border px-3 py-2 text-sm text-slate-700">
        <option>Priorität: Alle</option>
      </select>
      <select className="rounded-lg border px-3 py-2 text-sm text-slate-700">
        <option>Leistungstyp: Alle</option>
      </select>
      <button className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
        <Filter className="h-4 w-4" />
        Weitere Filter
      </button>
    </div>
  );
}
