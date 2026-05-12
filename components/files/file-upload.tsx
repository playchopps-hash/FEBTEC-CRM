"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const allowed = ["application/pdf", "image/png", "image/jpeg", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/zip"];

interface Props {
  companyId?: string;
  inquiryId?: string;
  offerId?: string;
  projectId?: string;
  onUploaded?: () => void;
}

export function FileUpload({ companyId, inquiryId, offerId, projectId, onUploaded }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) return;
    if (!allowed.includes(file.type)) {
      setError("Dateityp nicht erlaubt. Erlaubt: PDF, PNG, JPG, JPEG, DOCX, XLSX, ZIP.");
      return;
    }
    setLoading(true);
    setError(null);

    const path = `${Date.now()}-${file.name}`;
    const { error: storageError } = await supabase.storage.from("crm-files").upload(path, file);
    if (storageError) {
      setError(storageError.message);
      setLoading(false);
      return;
    }

    const { error: dbError } = await supabase.from("files").insert({
      company_id: companyId || null,
      inquiry_id: inquiryId || null,
      offer_id: offerId || null,
      project_id: projectId || null,
      file_name: file.name,
      original_file_name: file.name,
      storage_bucket: "crm-files",
      storage_path: path,
      mime_type: file.type,
      size_bytes: file.size,
      document_type: file.type,
    });

    if (dbError) setError(dbError.message);
    else {
      setFile(null);
      onUploaded?.();
    }
    setLoading(false);
  };

  return (
    <div className="rounded-xl border bg-white p-4 space-y-3">
      <h3 className="text-sm font-semibold">Datei hochladen</h3>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm" />
      <button onClick={handleUpload} disabled={!file || loading} className="rounded bg-slate-900 px-3 py-2 text-sm text-white disabled:opacity-50">
        {loading ? "Lädt hoch..." : "Hochladen"}
      </button>
    </div>
  );
}
