import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("projects").select("*, companies(name), inquiries(title), offers(offer_number)").eq("id", id).single();
  if (!data) return <p>Projekt nicht gefunden.</p>;
  return <section className="space-y-4"><Link href="/projekte" className="text-sm text-blue-700">← Zurück</Link><h2 className="text-2xl font-semibold">Projekt {data.project_number}</h2><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Status</dt><dd className="mb-2">{data.status}</dd><dt>Firma</dt><dd className="mb-2">{(data.companies as {name:string}|null)?.name || "-"}</dd><dt>Anfrage</dt><dd className="mb-2">{(data.inquiries as {title:string}|null)?.title || "-"}</dd><dt>Angebot</dt><dd className="mb-2">{(data.offers as {offer_number:string}|null)?.offer_number || "-"}</dd><dt>Verantwortliche Person</dt><dd className="mb-2">{data.responsible_person || "-"}</dd><dt>Übergabenotizen</dt><dd>{data.handover_notes || "-"}</dd></dl></section>;
}
