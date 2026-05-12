import { z } from "zod";

export const companySchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen haben."),
  industry: z.string().optional(),
  website: z.string().url("Bitte eine gültige URL eingeben.").optional().or(z.literal("")),
  email: z.string().email("Bitte eine gültige E-Mail eingeben.").optional().or(z.literal("")),
  phone: z.string().optional(),
});

export const contactSchema = z.object({
  company_id: z.string().uuid("Bitte eine Firma auswählen."),
  first_name: z.string().min(1, "Vorname ist erforderlich."),
  last_name: z.string().min(1, "Nachname ist erforderlich."),
  email: z.string().email("Bitte eine gültige E-Mail eingeben.").optional().or(z.literal("")),
  phone: z.string().optional(),
  role: z.string().optional(),
});

export const inquirySchema = z.object({
  company_id: z.string().uuid("Bitte eine Firma auswählen."),
  contact_id: z.string().uuid("Bitte einen Ansprechpartner auswählen.").optional().or(z.literal("")),
  title: z.string().min(3, "Titel ist zu kurz."),
  service_type: z.string().min(1, "Leistungstyp ist erforderlich."),
  description: z.string().optional(),
  quantity: z.coerce.number().positive("Menge muss größer als 0 sein."),
  target_date: z.string().min(1, "Zieltermin ist erforderlich."),
  priority: z.string().min(1, "Priorität ist erforderlich."),
  status: z.string().min(1, "Status ist erforderlich."),
  next_action: z.string().optional(),
  next_action_date: z.string().optional(),
});
