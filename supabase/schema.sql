-- SkillPulse SIH 2026 · Supabase/Postgres schema
create extension if not exists pgcrypto;

create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text unique,
  program text,
  region text,
  skills jsonb not null default '{}'::jsonb,
  placement_readiness numeric default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists postings (
  id uuid primary key default gen_random_uuid(),
  industry_id text,
  title text not null,
  type text,
  region text,
  required_skills jsonb not null default '[]'::jsonb,
  source text default 'demo',
  created_at timestamptz not null default now()
);

create table if not exists assessments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  assessment_name text not null,
  score numeric,
  difficulty text,
  answers jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists credentials (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  credential_name text not null,
  issuer text,
  issue_year int,
  fingerprint_sha256 text,
  verification_status text default 'pending',
  evidence_url text,
  created_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  event_type text not null,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table students enable row level security;
alter table postings enable row level security;
alter table assessments enable row level security;
alter table credentials enable row level security;
alter table audit_logs enable row level security;

-- Add production RLS policies after mapping Supabase Auth users to application roles.
