create schema if not exists maizecare;

grant usage on schema maizecare to anon, authenticated, service_role;
grant all on all tables in schema maizecare to anon, authenticated, service_role;
grant all on all routines in schema maizecare to anon, authenticated, service_role;
grant all on all sequences in schema maizecare to anon, authenticated, service_role;

create type maizecare.user_role as enum ('FARMER', 'CUSTOMER', 'ADMIN');
create type maizecare.guide_type as enum ('PEST', 'DISEASE');
create type maizecare.listing_status as enum ('ACTIVE', 'SOLD', 'CANCELLED');
create type maizecare.request_status as enum ('PENDING', 'APPROVED', 'REJECTED', 'COMPLETED', 'CANCELLED');
create type maizecare.transaction_type as enum ('EXPENSE', 'INCOME');

create table maizecare.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text not null,
  county text not null,
  role maizecare.user_role not null default 'FARMER',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.disease_guides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type maizecare.guide_type not null,
  severity text not null default 'Medium',
  affected_stage text not null,
  symptoms text not null,
  causes text,
  prevention text not null,
  control_measures text not null,
  recommended_products text,
  image_url text,
  created_by uuid references maizecare.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.produce_listings (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  farmer_name text not null,
  farmer_phone text not null,
  county text not null,
  location_description text not null,
  maize_variety text not null,
  quantity_kg numeric not null check (quantity_kg > 0),
  price_per_kg numeric not null check (price_per_kg >= 0),
  pricing_mode text not null check (pricing_mode in ('PER_KG', 'WHOLE_LOT')),
  moisture_level text,
  description text,
  image_urls text[] not null default '{}',
  status maizecare.listing_status not null default 'ACTIVE',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.machinery_listings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  description text not null,
  county text not null,
  location_description text not null,
  price_per_day numeric not null check (price_per_day >= 0),
  owner_contact text not null,
  availability_status text not null default 'AVAILABLE',
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.machinery_requests (
  id uuid primary key default gen_random_uuid(),
  machinery_id uuid not null references maizecare.machinery_listings(id) on delete cascade,
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  farmer_name text not null,
  farmer_phone text not null,
  requested_start_date date not null,
  requested_end_date date not null,
  farm_location text not null,
  notes text,
  status maizecare.request_status not null default 'PENDING',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.farm_transactions (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  type maizecare.transaction_type not null,
  category text not null,
  description text,
  amount numeric not null check (amount >= 0),
  transaction_date date not null,
  season text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.farm_tasks (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  title text not null,
  description text,
  task_type text not null,
  due_date date not null,
  completed boolean not null default false,
  reminder_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.farm_records (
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

create table maizecare.diagnosis_submissions (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  image_url text,
  symptoms text[] not null default '{}',
  growth_stage text not null,
  notes text,
  suggested_guide_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);

create table maizecare.market_requests (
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

create table maizecare.market_messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references maizecare.market_requests(id) on delete cascade,
  sender_id uuid not null references maizecare.profiles(id) on delete cascade,
  sender_name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table maizecare.chat_threads (
  id uuid primary key default gen_random_uuid(),
  farmer_id uuid not null references maizecare.profiles(id) on delete cascade,
  farmer_name text not null,
  subject text not null,
  unread_for_admin int not null default 0,
  unread_for_farmer int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table maizecare.chat_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references maizecare.chat_threads(id) on delete cascade,
  sender_id uuid not null references maizecare.profiles(id) on delete cascade,
  sender_name text not null,
  message text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index produce_listings_active_idx on maizecare.produce_listings (status, county, created_at desc);
create index machinery_requests_farmer_idx on maizecare.machinery_requests (farmer_id, status);
create index farm_transactions_farmer_idx on maizecare.farm_transactions (farmer_id, transaction_date desc);
create index farm_tasks_farmer_idx on maizecare.farm_tasks (farmer_id, due_date);
create index farm_records_farmer_idx on maizecare.farm_records (farmer_id, planting_date desc);
create index diagnosis_submissions_farmer_idx on maizecare.diagnosis_submissions (farmer_id, created_at desc);
create index market_requests_participants_idx on maizecare.market_requests (buyer_id, farmer_id, status);
create index market_messages_request_idx on maizecare.market_messages (request_id, created_at);
create index chat_messages_thread_idx on maizecare.chat_messages (thread_id, created_at);

alter table maizecare.profiles enable row level security;
alter table maizecare.disease_guides enable row level security;
alter table maizecare.produce_listings enable row level security;
alter table maizecare.machinery_listings enable row level security;
alter table maizecare.machinery_requests enable row level security;
alter table maizecare.farm_transactions enable row level security;
alter table maizecare.farm_tasks enable row level security;
alter table maizecare.farm_records enable row level security;
alter table maizecare.diagnosis_submissions enable row level security;
alter table maizecare.market_requests enable row level security;
alter table maizecare.market_messages enable row level security;
alter table maizecare.chat_threads enable row level security;
alter table maizecare.chat_messages enable row level security;

create or replace function maizecare.current_role()
returns maizecare.user_role
language sql
security definer
set search_path = public
as $$
  select role from maizecare.profiles where id = auth.uid()
$$;



create or replace function maizecare.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = maizecare, public
as $$
begin
  insert into maizecare.profiles (id, full_name, email, phone, county, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'county', ''),
    coalesce((new.raw_user_meta_data ->> 'role')::maizecare.user_role, 'FARMER'::maizecare.user_role)
  )
  on conflict (id) do update set
    full_name = excluded.full_name,
    email = excluded.email,
    phone = excluded.phone,
    county = excluded.county,
    role = excluded.role,
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_maizecare on auth.users;
create trigger on_auth_user_created_maizecare
after insert on auth.users
for each row execute function maizecare.handle_new_user();

create policy "profiles own read" on maizecare.profiles for select using (id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "profiles own update" on maizecare.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles insert self" on maizecare.profiles for insert with check (id = auth.uid());

create policy "guides readable" on maizecare.disease_guides for select using (true);
create policy "guides admin write" on maizecare.disease_guides for all using (maizecare.current_role() = 'ADMIN') with check (maizecare.current_role() = 'ADMIN');

create policy "active produce readable" on maizecare.produce_listings for select using (status = 'ACTIVE' or farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "farmers manage own produce" on maizecare.produce_listings for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());

create policy "machinery readable" on maizecare.machinery_listings for select using (true);
create policy "machinery admin write" on maizecare.machinery_listings for all using (maizecare.current_role() = 'ADMIN') with check (maizecare.current_role() = 'ADMIN');

create policy "requests farmer or admin read" on maizecare.machinery_requests for select using (farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "requests farmer create" on maizecare.machinery_requests for insert with check (farmer_id = auth.uid());
create policy "requests admin update" on maizecare.machinery_requests for update using (maizecare.current_role() = 'ADMIN') with check (maizecare.current_role() = 'ADMIN');

create policy "transactions own" on maizecare.farm_transactions for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());
create policy "tasks own" on maizecare.farm_tasks for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());
create policy "farm records own" on maizecare.farm_records for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());
create policy "diagnosis own" on maizecare.diagnosis_submissions for all using (farmer_id = auth.uid()) with check (farmer_id = auth.uid());
create policy "market requests participants" on maizecare.market_requests for select using (buyer_id = auth.uid() or farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "market requests buyer create" on maizecare.market_requests for insert with check (buyer_id = auth.uid());
create policy "market requests farmer update" on maizecare.market_requests for update using (farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "market messages participants read" on maizecare.market_messages for select using (
  exists (select 1 from maizecare.market_requests r where r.id = request_id and (r.buyer_id = auth.uid() or r.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN'))
);
create policy "market messages participants insert" on maizecare.market_messages for insert with check (
  sender_id = auth.uid()
  and exists (select 1 from maizecare.market_requests r where r.id = request_id and (r.buyer_id = auth.uid() or r.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN'))
);

create policy "threads participant or admin" on maizecare.chat_threads for select using (farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');
create policy "threads farmer create" on maizecare.chat_threads for insert with check (farmer_id = auth.uid());
create policy "threads participant update" on maizecare.chat_threads for update using (farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN');

create policy "messages participant read" on maizecare.chat_messages
for select using (
  exists (
    select 1 from maizecare.chat_threads t
    where t.id = thread_id and (t.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN')
  )
);

create policy "messages participant insert" on maizecare.chat_messages
for insert with check (
  sender_id = auth.uid()
  and exists (
    select 1 from maizecare.chat_threads t
    where t.id = thread_id and (t.farmer_id = auth.uid() or maizecare.current_role() = 'ADMIN')
  )
);


grant usage on schema maizecare to anon, authenticated, service_role;
grant all on all tables in schema maizecare to anon, authenticated, service_role;
grant all on all routines in schema maizecare to anon, authenticated, service_role;
grant all on all sequences in schema maizecare to anon, authenticated, service_role;
alter default privileges in schema maizecare grant all on tables to anon, authenticated, service_role;
alter default privileges in schema maizecare grant all on routines to anon, authenticated, service_role;
alter default privileges in schema maizecare grant all on sequences to anon, authenticated, service_role;
