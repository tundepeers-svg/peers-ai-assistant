create table if not exists public.google_accounts (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  google_email text,

  access_token text not null,

  refresh_token text,

  expiry_date bigint,

  scope text,

  token_type text,

  created_at timestamptz default now(),

  updated_at timestamptz default now(),

  unique(user_id)
);