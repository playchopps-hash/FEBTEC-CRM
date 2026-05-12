import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function TechnicalReviewDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase
    .from("technical_reviews")
    .select("*, inquiries(title)")
    .eq("id", id)
    .single();

  if (!data) return <p>Technische Bewertung nicht gefunden.</p>;

  return (
    <section className="space-y-4">
      <Link href="/technische-bewertung" className="text-sm text-blue-700">← Zurück zur Übersicht</Link>
      <h2 className="text-2xl font-semibold">Technische Bewertung</h2>
      <dl className="rounded-xl border bg-white p-4 text-sm space-y-2">
        <div><dt className="text-slate-500">Anfrage</dt><dd>{(data.inquiries as { title: string } | null)?.title || "-"}</dd></div>
        <div><dt className="text-slate-500">Machbarkeit</dt><dd>{data.feasibility_status}</dd></div>
        <div><dt className="text-slate-500">Benötigte Materialien</dt><dd>{data.required_materials || "-"}</dd></div>
        <div><dt className="text-slate-500">Benötigte Werkzeuge</dt><dd>{data.required_tools || "-"}</dd></div>
        <div><dt className="text-slate-500">Externe Beschaffung erforderlich</dt><dd>{data.external_procurement_required ? "Ja" : "Nein"}</dd></div>
        <div><dt className="text-slate-500">Interner Kapazitätsstatus</dt><dd>{data.internal_capacity_status}</dd></div>
        <div><dt className="text-slate-500">Technische Risiken</dt><dd>{data.technical_risks || "-"}</dd></div>
        <div><dt className="text-slate-500">Qualitätsanforderungen</dt><dd>{data.quality_requirements || "-"}</dd></div>
        <div><dt className="text-slate-500">Entscheidung</dt><dd>{data.decision}</dd></div>
        <div><dt className="text-slate-500">Notizen</dt><dd>{data.reviewer_notes || "-"}</dd></div>
      </dl>
    </section>
  );
}
