"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { companySchema } from "@/lib/validation/crm";

type Company = { id: string; name: string; industry: string | null; website: string | null; email: string | null; phone: string | null };
const initial = { name: "", industry: "", website: "", email: "", phone: "" };

export default function CompaniesPage() {
  const [items, setItems] = useState<Company[]>([]);
  const [form, setForm] = useState(initial);
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => { setLoading(true); const { data, error } = await supabase.from("companies").select("*").order("created_at", { ascending: false }); if (error) setError(error.message); else setItems(data as Company[]); setLoading(false);};
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = companySchema.safeParse(form);
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    setError(null);
    const payload = { ...parsed.data, website: parsed.data.website || null, email: parsed.data.email || null };
    const res = editing ? await supabase.from("companies").update(payload).eq("id", editing) : await supabase.from("companies").insert(payload);
    if (res.error) setError(res.error.message); else { setForm(initial); setEditing(null); load(); }
  };

  const onEdit = (item: Company) => { setEditing(item.id); setForm({ name: item.name, industry: item.industry || "", website: item.website || "", email: item.email || "", phone: item.phone || "" }); };
  const onDelete = async (id: string) => { if (!confirm("Firma wirklich löschen?")) return; const { error } = await supabase.from("companies").delete().eq("id", id); if (error) setError(error.message); else load(); };

  return <div className="space-y-4"><h2 className="text-2xl font-semibold">Firmen</h2>{error && <p className="text-sm text-red-600">{error}</p>}<form onSubmit={submit} className="grid gap-2 rounded-xl border bg-white p-4 md:grid-cols-5"><input className="rounded border p-2" placeholder="Firmenname" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/><input className="rounded border p-2" placeholder="Branche" value={form.industry} onChange={(e)=>setForm({...form,industry:e.target.value})}/><input className="rounded border p-2" placeholder="Website" value={form.website} onChange={(e)=>setForm({...form,website:e.target.value})}/><input className="rounded border p-2" placeholder="E-Mail" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/><div className="flex gap-2"><button className="rounded bg-slate-900 px-3 py-2 text-white">{editing?"Speichern":"Anlegen"}</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setForm(initial);}} className="rounded border px-3 py-2">Abbrechen</button>}</div></form>{loading?<p>Lädt...</p>:<div className="rounded-xl border bg-white"><table className="w-full text-sm"><thead><tr className="border-b text-left"><th className="p-3">Name</th><th>Branche</th><th>Kontakt</th><th></th></tr></thead><tbody>{items.map(c=><tr key={c.id} className="border-b"><td className="p-3"><Link className="text-blue-700 hover:underline" href={`/firmen/${c.id}`}>{c.name}</Link></td><td>{c.industry}</td><td>{c.email || c.phone}</td><td className="space-x-2"><button onClick={()=>onEdit(c)}>Bearbeiten</button><button className="text-red-600" onClick={()=>onDelete(c.id)}>Löschen</button></td></tr>)}</tbody></table></div>}</div>;
}
