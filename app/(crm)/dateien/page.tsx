import { FileList } from "@/components/files/file-list";
import { FileUpload } from "@/components/files/file-upload";

export default function FilesPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Dateien</h2>
      <p className="text-sm text-slate-500">Dateien können mit Firma, Anfrage, Angebot oder Projekt verknüpft werden.</p>
      <FileUpload />
      <FileList />
    </section>
  );
}
