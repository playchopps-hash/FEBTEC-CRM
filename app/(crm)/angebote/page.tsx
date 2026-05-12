"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const statuses = ["Entwurf", "Versendet", "In Verhandlung", "Gewonnen", "Verloren"];

type Inquiry = { id: string; title: string; company_id: string };
type Company = { id: string; name: string };
type Offer = { id: string; inquiry_id: string; company_id: string; offer_number: string; offer_value: number|null; margin_estimate: number|null; delivery_time: string|null; validity_date: string|null; status: string; loss_reason: string|null; follow_up_date: string|null };

const init = { inquiry_id: "", company_id: "", offer_number: "", offer_value: "", margin_estimate: "", delivery_time: "", validity_date: "", status: "Entwurf", loss_reason: "", follow_up_date: "" };

export default function OffersPage() {
  const params = useSearchParams();
  const fromInquiry = params.get("inquiryId") || "";
  const [inquiries, setInquiries] = useState<Inquiry[]>([]); const [companies, setCompanies] = useState<Company[]>([]); const [offers, setOffers] = useState<Offer[]>([]); const [form, setForm] = useState({ ...init, inquiry_id: fromInquiry }); const [error, setError] = useState<string | null>(null); const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [iRes, cRes, oRes] = await Promise.all([
      supabase.from("inquiries").select("id,title,company_id"),
      supabase.from("companies").select("id,name"),
      supabase.from("offers").select("*").order("created_at", { ascending: false }),
    ]);
    if (iRes.error || cRes.error || oRes.error) setError(iRes.error?.message || cRes.error?.message || oRes.error?.message || "Fehler");
    else { setInquiries(iRes.data as Inquiry[]); setCompanies(cRes.data as Company[]); setOffers(oRes.data as Offer[]); }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (!form.company_id && form.inquiry_id) {
      const inquiry = inquiries.find((i) => i.id === form.inquiry_id);
      if (inquiry) setForm((f) => ({ ...f, company_id: inquiry.company_id }));
    }
  }, [form.inquiry_id, inquiries, form.company_id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, offer_value: form.offer_value ? Number(form.offer_value) : null, margin_estimate: form.margin_estimate ? Number(form.margin_estimate) : null };
    const { data, error } = await supabase.from("offers").insert(payload).select("id, status").single();
    if (error) setError(error.message); else { if(data?.status==="Versendet"){const d=new Date(); d.setDate(d.getDate()+3); await supabase.from("tasks").insert({title:"Angebot nachfassen",description:`Follow-up zu Angebot ${payload.offer_number}`,status:"Offen",priority:"Mittel",related_type:"offer",related_id:data.id,due_date:d.toISOString().slice(0,10)});} setForm(init); setError(null); load(); }
  };

  return <div className="space-y-4"><h2 className="text-2xl font-semibold">Angebote</h2>{error && <p className="text-sm text-red-600">{error}</p>}<form onSubmit={submit} className="grid gap-2 rounded-xl border bg-white p-4 md:grid-cols-3"><select className="rounded border p-2" value={form.inquiry_id} onChange={(e)=>setForm({...form,inquiry_id:e.target.value})}><option value="">Anfrage wählen</option>{inquiries.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select><select className="rounded border p-2" value={form.company_id} onChange={(e)=>setForm({...form,company_id:e.target.value})}><option value="">Firma wählen</option>{companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select><input className="rounded border p-2" placeholder="Angebotsnummer" value={form.offer_number} onChange={(e)=>setForm({...form,offer_number:e.target.value})}/><input className="rounded border p-2" placeholder="Angebotswert" value={form.offer_value} onChange={(e)=>setForm({...form,offer_value:e.target.value})}/><input className="rounded border p-2" placeholder="Margenschätzung %" value={form.margin_estimate} onChange={(e)=>setForm({...form,margin_estimate:e.target.value})}/><input className="rounded border p-2" placeholder="Lieferzeit" value={form.delivery_time} onChange={(e)=>setForm({...form,delivery_time:e.target.value})}/><input type="date" className="rounded border p-2" value={form.validity_date} onChange={(e)=>setForm({...form,validity_date:e.target.value})}/><select className="rounded border p-2" value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select><input className="rounded border p-2" placeholder="Verlustgrund" value={form.loss_reason} onChange={(e)=>setForm({...form,loss_reason:e.target.value})}/><input type="date" className="rounded border p-2" value={form.follow_up_date} onChange={(e)=>setForm({...form,follow_up_date:e.target.value})}/><button className="rounded bg-slate-900 px-3 py-2 text-white">Angebot erstellen</button></form>{loading?<p>Lädt...</p>:<div className="rounded-xl border bg-white"><table className="w-full text-sm"><thead><tr className="border-b"><th className="p-3 text-left">Nr.</th><th className="text-left">Status</th><th className="text-left">Wert</th><th></th></tr></thead><tbody>{offers.map(o=><tr key={o.id} className="border-b"><td className="p-3"><Link href={`/angebote/${o.id}`} className="text-blue-700 hover:underline">{o.offer_number}</Link></td><td>{o.status}</td><td>{o.offer_value ?? "-"}</td><td>{o.status==="Gewonnen"?<Link className="text-emerald-700 hover:underline" href={`/projekte?offerId=${o.id}`}>Projekt erstellen</Link>:"-"}</td></tr>)}</tbody></table></div>}</div>;
}
