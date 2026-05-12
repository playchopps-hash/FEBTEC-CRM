import { Bell, CircleUserRound } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Anfragen</h1>
        <p className="text-sm text-slate-500">Technische Kundenanfragen im Überblick</p>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-lg border p-2 text-slate-600 hover:bg-slate-50" aria-label="Benachrichtigungen">
          <Bell className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <CircleUserRound className="h-4 w-4 text-slate-600" />
          <span className="text-sm text-slate-700">Vertrieb FEBTEC</span>
        </div>
      </div>
    </header>
  );
}
