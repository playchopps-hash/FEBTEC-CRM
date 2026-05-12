"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type FileItem = { id: string; file_name: string; mime_type: string | null; size_bytes: number | null; created_at: string; storage_path: string; storage_bucket: string };

export function FileList({ inquiryId }: { inquiryId?: string }) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    let query = supabase.from("files").select("id,file_name,mime_type,size_bytes,created_at,storage_path,storage_bucket").order("created_at", { ascending: false });
    if (inquiryId) query = query.eq("inquiry_id", inquiryId);
    const { data } = await query;
    setFiles((data as FileItem[]) || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, [inquiryId]);

  return (
    <div className="rounded-xl border bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold">Dateiliste</h3>
      {loading ? <p className="text-sm">Lädt...</p> : (
        <ul className="space-y-2 text-sm">
          {files.length === 0 && <li className="text-slate-500">Keine Dateien vorhanden.</li>}
          {files.map((f) => (
            <li key={f.id} className="flex items-center justify-between border-b pb-2">
              <div>
                <p>{f.file_name}</p>
                <p className="text-xs text-slate-500">{f.mime_type || "-"} · {f.size_bytes ?? 0} Bytes</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
