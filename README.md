# Maize Care Web

An upgraded web/PWA rebuild of the original Maize Care final year project.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Supabase Realtime
- TanStack Query
- React Router
- React Hook Form + Zod

## Current Phase

Completed:

- Phase 1: App foundation, routing, responsive shell, Supabase client setup.
- Phase 2: Demo-safe auth flow, role selection, protected app area, farmer/customer/admin dashboards.
- Phase 3: Pest and disease library with search, filtering, and admin add form.
- Phase 4: Produce marketplace with farmer listing creation and buyer contact flow.
- Phase 5: Machinery listings, farmer hire requests, and admin approval/rejection flow.
- Phase 6: Profit/loss tracker with transaction entry and season summary.
- Phase 7: Farm task planner with completion and reminder flags.
- Phase 8: Admin-farmer support chat data model and demo chat UI.
- Phase 9: Supabase SQL schema, indexes, and Row Level Security policies.
- Phase 10: PWA manifest and service worker basics.
- Phase 11: Supabase credentials added locally.
- Phase 12: `maizecare` schema SQL applied in Supabase.

Next:

- Replace demo/localStorage persistence with live Supabase CRUD calls, starting with profiles and disease guides.
- Add Supabase Storage image upload UI for guide, produce, and machinery photos.
- Add realtime chat subscriptions through Supabase Realtime.
- Add end-to-end tests and prepare production deployment.

Immediate patch after the first schema run:

- Run `supabase/patches/001_auth_profile_trigger.sql` in Supabase SQL Editor if the main schema was already applied before this file existed. It creates profile rows automatically after new Supabase Auth signups.

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Supabase Setup

Copy `.env.example` to `.env.local` and fill in:

```text
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_SUPABASE_SCHEMA=maizecare
```

With these values present, the app can use the Supabase project. Without them, it falls back to demo mode so UI and routing still work locally.

## Database

The Supabase setup script is:

```text
supabase/schema.sql
```

It creates:

- profiles
- disease_guides
- produce_listings
- machinery_listings
- machinery_requests
- farm_transactions
- farm_tasks
- chat_threads
- chat_messages

It also enables RLS and adds policies for farmer, customer, and admin access.

The script creates and uses a dedicated schema named:

```text
maizecare
```

In Supabase, after running the SQL, expose the schema for the API:

1. Go to Project Settings.
2. Open API.
3. Add `maizecare` to exposed schemas.
4. Keep `public` if other apps in the same project still need it.
