export type InquiryStatus = "Neu" | "In Prüfung" | "Rückfrage offen" | "Angebot erstellt" | "Gewonnen";
export type InquiryPriority = "Niedrig" | "Mittel" | "Hoch" | "Kritisch";

export interface InquiryItem {
  id: string;
  title: string;
  company: string;
  contact: string;
  serviceType: string;
  quantity: number;
  targetDate: string;
  priority: InquiryPriority;
  status: InquiryStatus;
  nextAction: string;
}
