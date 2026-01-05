

-- ===============================
-- ACCOUNTS TABLE
-- ===============================
create table if not exists public.accounts (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  segment text,
  owner_email text,
  renewal_date date,
  created_at timestamptz default now()
);

-- ===============================
-- EVIDENCE TABLE
-- ===============================
create table if not exists public.evidence (
  id uuid primary key default uuid_generate_v4(),
  account_id uuid references public.accounts(id) on delete cascade,
  type text check (type in ('usage', 'support', 'update')),
  source text,
  summary text,
  raw_payload jsonb,
  created_at timestamptz default now()
);

-- ===============================
-- QBR RUNS TABLE
-- ===============================
create table if not exists public.qbr_runs (
  id uuid primary key default uuid_generate_v4(),
  account_id uuid references public.accounts(id) on delete cascade,
  status text,
  output jsonb,
  generated_at timestamptz default now()
);

-- ===============================
-- ACTIONS TABLE
-- ===============================
create table if not exists public.actions (
  id uuid primary key default uuid_generate_v4(),
  qbr_id uuid references public.qbr_runs(id) on delete cascade,
  action_type text,
  description text,
  linked_evidence_ids uuid[],
  created_at timestamptz default now()
);

-- ===============================
-- DISABLE RLS (POC SIMPLICITY)
-- ===============================
alter table public.accounts disable row level security;
alter table public.evidence disable row level security;
alter table public.qbr_runs disable row level security;
alter table public.actions disable row level security;

-- ===============================
-- SEED: UMBRELLA CORP ACCOUNT
-- ===============================
insert into public.accounts (name, segment, owner_email, renewal_date)
values (
  'Umbrella Corp',
  'Enterprise',
  'csm@company.com',
  '2026-12-31'
);

-- ===============================
-- FETCH UMBRELLA CORP ID
-- ===============================
-- (Used implicitly in subqueries below)

-- ===============================
-- SEED: USAGE EVIDENCE
-- ===============================
insert into public.evidence (account_id, type, source, summary, raw_payload)
select
  id,
  'usage',
  'product_analytics',
  'Weekly active usage declined by 22% over the last quarter',
  '{"wau":140,"trend":"-22%","period":"Q3"}'
from public.accounts
where name = 'Umbrella Corp';

-- ===============================
-- SEED: SUPPORT EVIDENCE (RISK)
-- ===============================
insert into public.evidence (account_id, type, source, summary, raw_payload)
select
  id,
  'support',
  'zendesk',
  'Multiple high-severity tickets related to processing latency',
  '{"ticket_count":4,"severity":"high"}'
from public.accounts
where name = 'Umbrella Corp';

-- ===============================
-- SEED: PRODUCT UPDATE EVIDENCE
-- ===============================
insert into public.evidence (account_id, type, source, summary, raw_payload)
select
  id,
  'update',
  'release_notes',
  'Released v3.3 with new bulk ingestion capabilities',
  '{"release":"v3.3","impact":"new_feature"}'
from public.accounts
where name = 'Umbrella Corp';
