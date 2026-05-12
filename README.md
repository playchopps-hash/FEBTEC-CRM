# FEBTEC CRM (MVP)

Technisches B2B CRM als MVP für FEBTEC.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui-kompatible Basisstruktur
- Supabase (Auth, Database, Storage)
- PostgreSQL Schema unter `database/schema.sql`

## Module (MVP-Struktur)

- Dashboard
- Firmen
- Ansprechpartner
- Anfragen
- Technische Bewertung
- Angebote
- Projekte
- Aufgaben
- Dateien

## Setup

1. Abhängigkeiten installieren:

```bash
npm install
```

2. Umgebungsvariablen setzen:

```bash
cp .env.example .env.local
```

3. Werte in `.env.local` ergänzen (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

4. Entwicklungsserver starten:

```bash
npm run dev
```

App läuft dann unter `http://localhost:3000`.

## Datenbank

- SQL-Schema: `database/schema.sql`
- Schema in Supabase SQL Editor ausführen.

## Hinweise zur Architektur

- Routing über `app/(crm)/...`
- Gemeinsame Typen unter `types/`
- Layout-/Navigationskomponenten unter `components/layout/`
- Supabase Client unter `lib/supabase.ts`
