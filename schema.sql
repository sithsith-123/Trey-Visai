-- Paste into Supabase > SQL Editor > Run
create table if not exists user_data (user_id uuid primary key references auth.users on delete cascade, data jsonb not null default '{}'::jsonb, updated_at timestamptz default now());
alter table user_data enable row level security;
create policy "own data" on user_data for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
