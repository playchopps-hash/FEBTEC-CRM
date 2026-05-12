import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function ContactDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("contacts").select("*, companies(name)").eq("id", id).single();
  if (!data) return <p>Nicht gefunden.</p>;
  return <section className="space-y-4"><Link href="/ansprechpartner" className="text-sm text-blue-700">← Zurück</Link><h2 className="text-2xl font-semibold">{data.first_name} {data.last_name}</h2><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Firma</dt><dd className="mb-2">{(data.companies as {name:string}|null)?.name || "-"}</dd><dt>Rolle</dt><dd className="mb-2">{data.role || "-"}</dd><dt>E-Mail</dt><dd>{data.email || "-"}</dd></dl></section>;
}
