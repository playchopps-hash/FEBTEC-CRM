-- FEBTEC CRM MVP Schema (PostgreSQL / Supabase)
create extension if not exists "pgcrypto";

create table if not exists companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  website text,
  industry text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  email text,
  phone text,
  role text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references companies(id) on delete restrict,
  contact_id uuid references contacts(id) on delete set null,
  title text not null,
  description text,
  status text not null default 'offen',
  priority text,
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists technical_reviews (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references inquiries(id) on delete cascade,
  reviewer_id uuid,
  summary text,
  feasibility text,
  risks text,
  status text not null default 'offen',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists offers (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references inquiries(id) on delete restrict,
  offer_number text unique,
  valid_until date,
  amount numeric(14,2),
  currency text not null default 'EUR',
  status text not null default 'offen',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  offer_id uuid references offers(id) on delete set null,
  company_id uuid not null references companies(id) on delete restrict,
  name text not null,
  status text not null default 'offen',
  start_date date,
  target_end_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete set null,
  inquiry_id uuid references inquiries(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  title text not null,
  description text,
  due_date date,
  status text not null default 'offen',
  assigned_to uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists files (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete set null,
  inquiry_id uuid references inquiries(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  file_name text not null,
  storage_path text not null,
  mime_type text,
  size_bytes bigint,
  uploaded_by uuid,
  created_at timestamptz not null default now()
);
