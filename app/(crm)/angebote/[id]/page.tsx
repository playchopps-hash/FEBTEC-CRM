import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function OfferDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("offers").select("*, companies(name), inquiries(title)").eq("id", id).single();
  if (!data) return <p>Angebot nicht gefunden.</p>;
  return <section className="space-y-4"><Link href="/angebote" className="text-sm text-blue-700">← Zurück</Link><h2 className="text-2xl font-semibold">Angebot {data.offer_number}</h2><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Firma</dt><dd className="mb-2">{(data.companies as {name:string}|null)?.name || "-"}</dd><dt>Anfrage</dt><dd className="mb-2">{(data.inquiries as {title:string}|null)?.title || "-"}</dd><dt>Status</dt><dd className="mb-2">{data.status}</dd><dt>Wert</dt><dd className="mb-2">{data.offer_value ?? "-"}</dd><dt>Lieferzeit</dt><dd>{data.delivery_time || "-"}</dd></dl>{data.status==="Gewonnen"&&<Link className="inline-block rounded bg-emerald-600 px-3 py-2 text-sm text-white" href={`/projekte?offerId=${data.id}`}>Projekt aus Angebot erstellen</Link>}</section>;
}
