-- FEBTEC CRM Schema (PostgreSQL / Supabase)
-- Fokus: technisches B2B-CRM mit klaren Relationen, Status-Checks und performanten Indexen.

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Hilfsfunktion: updated_at automatisch pflegen
-- ------------------------------------------------------------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- Stammdaten
-- ------------------------------------------------------------
create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  legal_name text,
  customer_number text unique,
  vat_id text,
  industry text,
  website text,
  phone text,
  email text,
  address_street text,
  address_zip text,
  address_city text,
  address_country text default 'Deutschland',
  account_manager uuid,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  role text,
  department text,
  email text,
  phone text,
  mobile text,
  is_primary boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Vertriebs-Pipeline
-- ------------------------------------------------------------
create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete restrict,
  contact_id uuid references contacts(id) on delete set null,
  title text not null,
  service_type text not null,
  description text,
  quantity numeric(12,2),
  target_date date,
  priority text not null default 'Mittel',
  status text not null default 'Neu',
  next_action text,
  next_action_date date,
  source text,
  estimated_value_eur numeric(14,2),
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint inquiries_service_type_check check (
    service_type in ('Montage', 'Lötaufgabe', 'Prototypenbau', 'Lasergravur', 'Consulting', 'Bauteilehandel', 'Sonstiges')
  ),
  constraint inquiries_priority_check check (
    priority in ('Niedrig', 'Mittel', 'Hoch', 'Kritisch')
  ),
  constraint inquiries_status_check check (
    status in ('Neu', 'In Prüfung', 'Rückfrage offen', 'Angebot erstellt', 'Gewonnen', 'Verloren')
  )
);

create table if not exists technical_reviews (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references inquiries(id) on delete cascade,
  feasibility_status text not null,
  required_materials text,
  required_tools text,
  external_procurement_required boolean not null default false,
  internal_capacity_status text not null,
  technical_risks text,
  quality_requirements text,
  decision text not null,
  reviewer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint technical_reviews_decision_check check (
    decision in ('Angebot erstellen', 'Rückfrage stellen', 'Ablehnen', 'Musterphase starten')
  )
);

create table if not exists offers (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references inquiries(id) on delete restrict,
  company_id uuid not null references companies(id) on delete restrict,
  offer_number text not null unique,
  offer_value numeric(14,2),
  margin_estimate numeric(5,2),
  delivery_time text,
  validity_date date,
  status text not null default 'Entwurf',
  loss_reason text,
  follow_up_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint offers_status_check check (
    status in ('Entwurf', 'Versendet', 'In Verhandlung', 'Gewonnen', 'Verloren')
  )
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid not null references offers(id) on delete restrict,
  inquiry_id uuid not null references inquiries(id) on delete restrict,
  company_id uuid not null references companies(id) on delete restrict,
  project_number text not null unique,
  status text not null default 'Auftrag erhalten',
  start_date date,
  target_date date,
  responsible_person text,
  handover_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_status_check check (
    status in ('Auftrag erhalten', 'Unterlagen offen', 'In Vorbereitung', 'In Bearbeitung', 'Qualitätsprüfung', 'Abgeschlossen')
  )
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete set null,
  contact_id uuid references contacts(id) on delete set null,
  inquiry_id uuid references inquiries(id) on delete set null,
  offer_id uuid references offers(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  title text not null,
  description text,
  due_date date,
  priority text not null default 'Mittel',
  status text not null default 'Offen',
  assigned_to text,
  related_type text,
  related_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_priority_check check (
    priority in ('Niedrig', 'Mittel', 'Hoch', 'Kritisch')
  ),
  constraint tasks_status_check check (
    status in ('Offen', 'In Arbeit', 'Erledigt', 'Überfällig')
  ),
  constraint tasks_related_type_check check (
    related_type in ('company', 'contact', 'inquiry', 'offer', 'project')
  )
);

create table if not exists files (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete set null,
  inquiry_id uuid references inquiries(id) on delete set null,
  offer_id uuid references offers(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  technical_review_id uuid references technical_reviews(id) on delete set null,
  file_name text not null,
  original_file_name text,
  storage_bucket text not null default 'crm-files',
  storage_path text not null,
  mime_type text,
  size_bytes bigint,
  document_type text,
  uploaded_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists activity_log (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete set null,
  contact_id uuid references contacts(id) on delete set null,
  inquiry_id uuid references inquiries(id) on delete set null,
  offer_id uuid references offers(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  task_id uuid references tasks(id) on delete set null,
  entity_type text not null,
  entity_id uuid,
  action text not null,
  title text,
  details jsonb not null default '{}'::jsonb,
  created_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint activity_log_entity_type_check check (
    entity_type in ('company', 'contact', 'inquiry', 'technical_review', 'offer', 'project', 'task', 'file')
  )
);

-- ------------------------------------------------------------
-- Indizes (inkl. explizit angeforderter IDs)
-- ------------------------------------------------------------
create index if not exists idx_contacts_company_id on contacts(company_id);

create index if not exists idx_inquiries_company_id on inquiries(company_id);
create index if not exists idx_inquiries_contact_id on inquiries(contact_id);
create index if not exists idx_inquiries_status on inquiries(status);

create index if not exists idx_technical_reviews_inquiry_id on technical_reviews(inquiry_id);
create index if not exists idx_technical_reviews_status on technical_reviews(status);

create index if not exists idx_offers_company_id on offers(company_id);
create index if not exists idx_offers_inquiry_id on offers(inquiry_id);
create index if not exists idx_offers_status on offers(status);

create index if not exists idx_projects_company_id on projects(company_id);
create index if not exists idx_projects_inquiry_id on projects(inquiry_id);
create index if not exists idx_projects_offer_id on projects(offer_id);
create index if not exists idx_projects_status on projects(status);

create index if not exists idx_tasks_company_id on tasks(company_id);
create index if not exists idx_tasks_inquiry_id on tasks(inquiry_id);
create index if not exists idx_tasks_offer_id on tasks(offer_id);
create index if not exists idx_tasks_project_id on tasks(project_id);
create index if not exists idx_tasks_status on tasks(status);

create index if not exists idx_files_company_id on files(company_id);
create index if not exists idx_files_inquiry_id on files(inquiry_id);
create index if not exists idx_files_offer_id on files(offer_id);
create index if not exists idx_files_project_id on files(project_id);

create index if not exists idx_activity_log_company_id on activity_log(company_id);
create index if not exists idx_activity_log_inquiry_id on activity_log(inquiry_id);
create index if not exists idx_activity_log_offer_id on activity_log(offer_id);
create index if not exists idx_activity_log_project_id on activity_log(project_id);
create index if not exists idx_activity_log_created_at on activity_log(created_at desc);

-- ------------------------------------------------------------
-- Trigger für updated_at
-- ------------------------------------------------------------
create or replace trigger trg_companies_updated_at
before update on companies
for each row execute function set_updated_at();

create or replace trigger trg_contacts_updated_at
before update on contacts
for each row execute function set_updated_at();

create or replace trigger trg_inquiries_updated_at
before update on inquiries
for each row execute function set_updated_at();

create or replace trigger trg_technical_reviews_updated_at
before update on technical_reviews
for each row execute function set_updated_at();

create or replace trigger trg_offers_updated_at
before update on offers
for each row execute function set_updated_at();

create or replace trigger trg_projects_updated_at
before update on projects
for each row execute function set_updated_at();

create or replace trigger trg_tasks_updated_at
before update on tasks
for each row execute function set_updated_at();

create or replace trigger trg_files_updated_at
before update on files
for each row execute function set_updated_at();

create or replace trigger trg_activity_log_updated_at
before update on activity_log
for each row execute function set_updated_at();
