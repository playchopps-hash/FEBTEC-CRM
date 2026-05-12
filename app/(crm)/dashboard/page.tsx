import { supabase } from "@/lib/supabase";

export default async function DashboardPage() {
  const today = new Date().toISOString().slice(0, 10);
  const { count } = await supabase.from("tasks").select("*", { count: "exact", head: true }).eq("due_date", today);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Heute fällige Aufgaben</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{count ?? 0}</p>
          <p className="mt-1 text-xs text-slate-500">Stand: {today}</p>
        </article>
      </div>
    </section>
  );
}
