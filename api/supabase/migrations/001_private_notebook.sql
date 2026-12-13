begin;

-- Leave the shared Project 4 table alone.
create table public.notebook_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  pdb_code text not null check (pdb_code ~ '^[1-9][A-Z0-9]{3}$'),
  chain_id text not null check (length(btrim(chain_id)) between 1 and 32),
  rotation integer not null check (rotation between -180 and 180),
  highlighted boolean not null,
  note text not null check (length(btrim(note)) between 1 and 240),
  created_at timestamptz not null default now()
);
create index entries_by_owner on public.notebook_entries(user_id, created_at desc, id desc);

alter table public.notebook_entries enable row level security;
revoke all on public.notebook_entries from public, anon, authenticated, service_role;
grant select, delete on public.notebook_entries to authenticated;
grant insert (user_id, pdb_code, chain_id, rotation, highlighted, note),
      update (note) on public.notebook_entries to authenticated;

create policy "Read my notes" on public.notebook_entries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create my notes" on public.notebook_entries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Edit my notes" on public.notebook_entries
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Remove my notes" on public.notebook_entries
  for delete to authenticated using ((select auth.uid()) = user_id);

commit;
