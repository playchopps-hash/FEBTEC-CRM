import Link from "next/link";
import { FileList } from "@/components/files/file-list";
import { FileUpload } from "@/components/files/file-upload";
import { supabase } from "@/lib/supabase";

export default async function InquiryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("inquiries").select("*, companies(name), contacts(first_name,last_name)").eq("id", id).single();
  const { data: review } = await supabase.from("technical_reviews").select("id").eq("inquiry_id", id).maybeSingle();
  const { data: tasks } = await supabase.from("tasks").select("id,title,status,due_date").eq("related_type", "inquiry").eq("related_id", id).order("due_date", { ascending: true });

  if (!data) return <p>Anfrage nicht gefunden.</p>;
  const contact = data.contacts as { first_name: string; last_name: string } | null;

  return <section className="space-y-4"><Link href="/anfragen" className="text-sm text-blue-700">← Zurück</Link><h2 className="text-2xl font-semibold">{data.title}</h2><div className="flex gap-2"><div className="inline-flex rounded-full px-3 py-1 text-xs font-medium border bg-slate-50">Technische Bewertung: {review ? "Abgeschlossen" : "Offen"}</div><Link href={`/angebote?inquiryId=${id}`} className="inline-flex rounded-full px-3 py-1 text-xs font-medium border bg-blue-50 text-blue-700">Angebot erstellen</Link></div><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Kunde</dt><dd className="mb-2">{(data.companies as {name:string}|null)?.name || "-"}</dd><dt>Ansprechpartner</dt><dd className="mb-2">{contact ? `${contact.first_name} ${contact.last_name}` : "-"}</dd><dt>Leistungstyp</dt><dd className="mb-2">{data.service_type}</dd><dt>Status</dt><dd className="mb-4">{data.status}</dd><dt>Technische Bewertung</dt><dd className="mb-4">{review ? <Link href={`/technische-bewertung/${review.id}`} className="text-blue-700 hover:underline">Zur technischen Bewertung</Link> : <Link href="/technische-bewertung" className="text-blue-700 hover:underline">Bewertung anlegen</Link>}</dd><dt>Zugehörige Aufgaben</dt><dd>{tasks && tasks.length > 0 ? <ul className="mt-1 space-y-1">{tasks.map((t) => <li key={t.id}><Link href={`/aufgaben/${t.id}`} className="text-blue-700 hover:underline">{t.title}</Link> · {t.status} · {t.due_date || "ohne Datum"}</li>)}</ul> : "Keine Aufgaben verknüpft."}</dd></dl><FileUpload inquiryId={id} companyId={data.company_id} /><FileList inquiryId={id} /></section>;
}
