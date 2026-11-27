-- Geniemagnet website — run this once in Supabase → SQL Editor
create extension if not exists "pgcrypto";

create table if not exists public.documents (
  id           uuid primary key default gen_random_uuid(),
  collection   text not null,
  slug         text not null,
  data         jsonb not null default '{}'::jsonb,
  status       text not null default 'draft' check (status in ('draft','published','scheduled')),
  scheduled_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (collection, slug)
);

create index if not exists documents_collection_idx on public.documents (collection);
create index if not exists documents_scheduled_idx on public.documents (status, scheduled_at);

-- Only the server (service role key) reads/writes. Block public anon access.
alter table public.documents enable row level security;

-- Public bucket for images/videos uploaded from the dashboard
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;
