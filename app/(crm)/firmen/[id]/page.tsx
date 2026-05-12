import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function CompanyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await supabase.from("companies").select("*").eq("id", id).single();

  if (!data) return <p>Firma nicht gefunden.</p>;
  return <section className="space-y-4"><Link href="/firmen" className="text-sm text-blue-700">← Zurück zu Firmen</Link><h2 className="text-2xl font-semibold">{data.name}</h2><dl className="rounded-xl border bg-white p-4 text-sm"><dt>Branche</dt><dd className="mb-2">{data.industry || "-"}</dd><dt>Website</dt><dd className="mb-2">{data.website || "-"}</dd><dt>E-Mail</dt><dd>{data.email || "-"}</dd></dl></section>;
}
