create table if not exists maizecare.farm_records (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  farm_name text not null,
  farm_size_acres numeric not null check (farm_size_acres > 0),
  planting_date date not null,
  fertilizer_date date,
  pesticide_date date,
  expected_harvest_date date,
  season text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists maizecare.diagnosis_submissions (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  image_url text,
  symptoms text[] not null default '{}',
  growth_stage text not null,
  notes text,
  suggested_guide_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists maizecare.market_requests (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references maizecare.produce_listings(id) on delete cascade,
  buyer_id uuid not null references maizecare.profiles(id) on delete cascade,
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  quantity_kg numeric not null check (quantity_kg > 0),
  offered_price_per_kg numeric not null check (offered_price_per_kg >= 0),
  message text,
  status text not null default 'PENDING' check (status in ('PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists maizecare.market_messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references maizecare.market_requests(id) on delete cascade,
  sender_id uuid not null references maizecare.profiles(id) on delete cascade,
  sender_name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists farm_records_farmer_idx on maizecare.farm_records (farmer_id, planting_date desc);
create index if not exists diagnosis_submissions_farmer_idx on maizecare.diagnosis_submissions (farmer_id, created_at desc);
create index if not exists market_requests_participants_idx on maizecare.market_requests (buyer_id, farmer_id, status);
create index if not exists market_messages_request_idx on maizecare.market_messages (request_id, created_at);

alter table maizecare.farm_records enable row level security;
alter table maizecare.diagnosis_submissions enable row level security;
alter table maizecare.market_requests enable row level security;
alter table maizecare.market_messages enable row level security;

drop policy if exists "farm records own" on maizecare.farm_records;
create policy "farm records own" on maizecare.farm_records for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());

drop policy if exists "diagnosis own" on maizecare.diagnosis_submissions;
create policy "diagnosis own" on maizecare.diagnosis_submissions for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());

drop policy if exists "market requests participants" on maizecare.market_requests;
create policy "market requests participants" on maizecare.market_requests for select using (buyer_id = auth.uid() or farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');

drop policy if exists "market requests buyer create" on maizecare.market_requests;
create policy "market requests buyer create" on maizecare.market_requests for insert with check (buyer_id = auth.uid());

drop policy if exists "market requests farmer update" on maizecare.market_requests;
create policy "market requests farmer update" on maizecare.market_requests for update using (farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');

drop policy if exists "market messages participants read" on maizecare.market_messages;
create policy "market messages participants read" on maizecare.market_messages for select using (
  exists (select 1 from maizecare.market_requests r where r.id = request_id and (r.buyer_id = auth.uid() or r.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN'))
);

drop policy if exists "market messages participants insert" on maizecare.market_messages;
create policy "market messages participants insert" on maizecare.market_messages for insert with check (
  sender_id = auth.uid()
  and exists (select 1 from maizecare.market_requests r where r.id = request_id and (r.buyer_id = auth.uid() or r.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN'))
);
