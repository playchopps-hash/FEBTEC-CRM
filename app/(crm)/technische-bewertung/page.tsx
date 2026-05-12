"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { z } from "zod";

const schema = z.object({
  inquiry_id: z.string().uuid("Bitte Anfrage auswählen."),
  feasibility_status: z.string().min(1, "Machbarkeitsstatus ist erforderlich."),
  required_materials: z.string().optional(),
  required_tools: z.string().optional(),
  external_procurement_required: z.boolean(),
  internal_capacity_status: z.string().min(1, "Kapazitätsstatus ist erforderlich."),
  technical_risks: z.string().optional(),
  quality_requirements: z.string().optional(),
  decision: z.enum(["Angebot erstellen", "Rückfrage stellen", "Ablehnen", "Musterphase starten"]),
  reviewer_notes: z.string().optional(),
});

type Inquiry = { id: string; title: string };
type Review = { id: string; inquiry_id: string; feasibility_status: string; decision: string; updated_at: string };

const initial = {
  inquiry_id: "",
  feasibility_status: "",
  required_materials: "",
  required_tools: "",
  external_procurement_required: false,
  internal_capacity_status: "",
  technical_risks: "",
  quality_requirements: "",
  decision: "Angebot erstellen",
  reviewer_notes: "",
};

export default function TechnicalReviewPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [iRes, rRes] = await Promise.all([
      supabase.from("inquiries").select("id,title").order("created_at", { ascending: false }),
      supabase.from("technical_reviews").select("id,inquiry_id,feasibility_status,decision,updated_at").order("updated_at", { ascending: false }),
    ]);
    if (iRes.error || rRes.error) setError(iRes.error?.message || rRes.error?.message || "Fehler beim Laden");
    else {
      setInquiries(iRes.data as Inquiry[]);
      setReviews(rRes.data as Review[]);
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    setError(null);
    const { error } = await supabase.from("technical_reviews").insert(parsed.data);
    if (error) setError(error.message);
    else {
      setForm(initial);
      load();
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Technische Bewertung</h2>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <form onSubmit={submit} className="grid gap-2 rounded-xl border bg-white p-4 md:grid-cols-2">
        <select className="rounded border p-2" value={form.inquiry_id} onChange={(e) => setForm({ ...form, inquiry_id: e.target.value })}>
          <option value="">Anfrage auswählen</option>
          {inquiries.map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
        </select>
        <input className="rounded border p-2" placeholder="Machbarkeitsstatus" value={form.feasibility_status} onChange={(e) => setForm({ ...form, feasibility_status: e.target.value })} />
        <input className="rounded border p-2" placeholder="Benötigte Materialien" value={form.required_materials} onChange={(e) => setForm({ ...form, required_materials: e.target.value })} />
        <input className="rounded border p-2" placeholder="Benötigte Werkzeuge" value={form.required_tools} onChange={(e) => setForm({ ...form, required_tools: e.target.value })} />
        <input className="rounded border p-2" placeholder="Interner Kapazitätsstatus" value={form.internal_capacity_status} onChange={(e) => setForm({ ...form, internal_capacity_status: e.target.value })} />
        <select className="rounded border p-2" value={form.decision} onChange={(e) => setForm({ ...form, decision: e.target.value })}>
          <option>Angebot erstellen</option><option>Rückfrage stellen</option><option>Ablehnen</option><option>Musterphase starten</option>
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.external_procurement_required} onChange={(e) => setForm({ ...form, external_procurement_required: e.target.checked })} />Externe Beschaffung erforderlich</label>
        <input className="rounded border p-2" placeholder="Technische Risiken" value={form.technical_risks} onChange={(e) => setForm({ ...form, technical_risks: e.target.value })} />
        <input className="rounded border p-2" placeholder="Qualitätsanforderungen" value={form.quality_requirements} onChange={(e) => setForm({ ...form, quality_requirements: e.target.value })} />
        <textarea className="rounded border p-2 md:col-span-2" placeholder="Notizen" value={form.reviewer_notes} onChange={(e) => setForm({ ...form, reviewer_notes: e.target.value })} />
        <button className="rounded bg-slate-900 px-3 py-2 text-white md:col-span-2">Bewertung speichern</button>
      </form>

      {loading ? <p>Lädt...</p> : <div className="rounded-xl border bg-white"><table className="w-full text-sm"><thead><tr className="border-b"><th className="p-3 text-left">Anfrage</th><th className="text-left">Machbarkeit</th><th className="text-left">Entscheidung</th><th></th></tr></thead><tbody>{reviews.map(r=>{const i=inquiries.find(x=>x.id===r.inquiry_id);return <tr key={r.id} className="border-b"><td className="p-3">{i?.title || "-"}</td><td>{r.feasibility_status}</td><td>{r.decision}</td><td><Link className="text-blue-700 hover:underline" href={`/technische-bewertung/${r.id}`}>Details</Link></td></tr>})}</tbody></table></div>}
    </div>
  );
}
