create extension if not exists pgcrypto;

create table if not exists public.wedding_messages (
  id uuid primary key default gen_random_uuid(),
  invitation_id text not null,
  name text not null,
  message text not null,
  visibility text not null default 'public' check (visibility in ('public', 'private')),
  reply text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists wedding_messages_invitation_created_idx
  on public.wedding_messages (invitation_id, created_at desc);

create table if not exists public.wedding_signatures (
  id uuid primary key default gen_random_uuid(),
  invitation_id text not null,
  user_card text not null,
  signature text not null,
  pos_x numeric(5,2) not null default 5 check (pos_x between 0 and 100),
  pos_y numeric(5,2) not null default 5 check (pos_y between 0 and 100),
  created_at timestamptz not null default now()
);

create index if not exists wedding_signatures_invitation_user_idx
  on public.wedding_signatures (invitation_id, user_card, created_at);

alter table public.wedding_messages enable row level security;
alter table public.wedding_signatures enable row level security;

-- The browser talks only to the Vercel API. Give database access only to its
-- server-side service_role key; keep public and authenticated roles ungranted.
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.wedding_messages to service_role;
grant select, insert, update, delete on table public.wedding_signatures to service_role;
