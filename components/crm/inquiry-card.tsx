import { InquiryItem } from "@/components/crm/types";

const priorityStyles: Record<InquiryItem["priority"], string> = {
  Niedrig: "bg-slate-100 text-slate-700",
  Mittel: "bg-blue-100 text-blue-700",
  Hoch: "bg-amber-100 text-amber-700",
  Kritisch: "bg-red-100 text-red-700",
};

export function InquiryCard({ inquiry }: { inquiry: InquiryItem }) {
  return (
    <article className="space-y-3 rounded-xl border bg-white p-3 shadow-sm">
      <div>
        <h4 className="text-sm font-semibold text-slate-900">{inquiry.title}</h4>
        <p className="text-xs text-slate-500">{inquiry.company}</p>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className={`rounded-full px-2 py-1 font-medium ${priorityStyles[inquiry.priority]}`}>{inquiry.priority}</span>
        <span className="text-slate-500">Ziel: {inquiry.targetDate}</span>
      </div>
      <p className="text-xs text-slate-600">Leistung: {inquiry.serviceType}</p>
    </article>
  );
}
