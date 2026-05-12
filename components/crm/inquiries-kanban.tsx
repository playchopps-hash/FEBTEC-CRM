import { InquiryCard } from "@/components/crm/inquiry-card";
import { InquiryItem, InquiryStatus } from "@/components/crm/types";

const columns: InquiryStatus[] = ["Neu", "In Prüfung", "Rückfrage offen", "Angebot erstellt", "Gewonnen"];

export function InquiriesKanban({ inquiries }: { inquiries: InquiryItem[] }) {
  return (
    <section className="grid gap-4 lg:grid-cols-5">
      {columns.map((column) => {
        const items = inquiries.filter((i) => i.status === column);
        return (
          <div key={column} className="rounded-xl border bg-slate-100/70 p-3">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">{column}</h3>
              <span className="rounded-full bg-white px-2 py-1 text-xs text-slate-500">{items.length}</span>
            </div>
            <div className="space-y-3">
              {items.map((inquiry) => (
                <InquiryCard key={inquiry.id} inquiry={inquiry} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
