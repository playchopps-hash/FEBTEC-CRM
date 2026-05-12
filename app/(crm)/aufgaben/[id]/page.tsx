import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function TaskDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("tasks").select("*").eq("id", id).single();
  if (!data) return <p>Aufgabe nicht gefunden.</p>;
  return <section className="space-y-4"><Link href="/aufgaben" className="text-sm text-blue-700">← Zurück</Link><h2 className="text-2xl font-semibold">{data.title}</h2><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Status</dt><dd className="mb-2">{data.status}</dd><dt>Fälligkeitsdatum</dt><dd className="mb-2">{data.due_date||"-"}</dd><dt>Priorität</dt><dd className="mb-2">{data.priority}</dd><dt>Zugewiesen an</dt><dd className="mb-2">{data.assigned_to||"-"}</dd><dt>Bezug</dt><dd>{data.related_type && data.related_id ? `${data.related_type} (${data.related_id})` : "-"}</dd></dl></section>;
}
