import { InquiryItem } from "@/components/crm/types";

export function InquiryDetailPanel({ inquiry }: { inquiry: InquiryItem }) {
  return (
    <aside className="w-full rounded-xl border bg-white p-5 lg:w-80">
      <h3 className="mb-4 text-base font-semibold">Anfrage-Details</h3>
      <dl className="space-y-3 text-sm">
        <div><dt className="text-slate-500">Kunde</dt><dd className="font-medium">{inquiry.company}</dd></div>
        <div><dt className="text-slate-500">Ansprechpartner</dt><dd className="font-medium">{inquiry.contact}</dd></div>
        <div><dt className="text-slate-500">Leistungstyp</dt><dd className="font-medium">{inquiry.serviceType}</dd></div>
        <div><dt className="text-slate-500">Stückzahl</dt><dd className="font-medium">{inquiry.quantity}</dd></div>
        <div><dt className="text-slate-500">Zieltermin</dt><dd className="font-medium">{inquiry.targetDate}</dd></div>
        <div><dt className="text-slate-500">Priorität</dt><dd className="font-medium">{inquiry.priority}</dd></div>
        <div><dt className="text-slate-500">Status</dt><dd className="font-medium">{inquiry.status}</dd></div>
        <div><dt className="text-slate-500">Nächste Aktion</dt><dd className="font-medium">{inquiry.nextAction}</dd></div>
      </dl>
    </aside>
  );
}
