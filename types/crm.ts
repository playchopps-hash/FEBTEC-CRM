export type CrmStatus = "offen" | "in_bearbeitung" | "abgeschlossen" | "archiviert";

export interface Company {
  id: string;
  name: string;
  website?: string;
  industry?: string;
  createdAt: string;
}

export interface Contact {
  id: string;
  companyId: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
}

export interface Inquiry {
  id: string;
  companyId: string;
  title: string;
  description?: string;
  status: CrmStatus;
}
