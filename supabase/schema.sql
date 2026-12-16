-- ============================================================================
-- Núcleo Familiar — Esquema dedicado en Supabase (`nucleo_familiar`)
-- Proyecto compartido del ecosistema: hgzsqufpxoreazwwppjq
-- Seguridad: GRANT USAGE solo a `authenticated` y `service_role` (SIN `anon`)
-- PostgREST Exposed schemas debe conservar:
--   public, storage, graphql_public, mastery, nucleo_familiar, armario
-- ============================================================================

create schema if not exists nucleo_familiar;

revoke all on schema nucleo_familiar from public, anon;
grant usage on schema nucleo_familiar to authenticated, service_role;

create table if not exists nucleo_familiar.families (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  invite_code text unique not null,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists nucleo_familiar.family_members (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references nucleo_familiar.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'parent',
  display_name text not null default 'Padre/Madre',
  joined_at timestamptz not null default now(),
  unique (family_id, user_id)
);

create table if not exists nucleo_familiar.family_sync_state (
  family_id uuid primary key references nucleo_familiar.families(id) on delete cascade,
  state_json jsonb not null,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

alter table nucleo_familiar.families enable row level security;
alter table nucleo_familiar.family_members enable row level security;
alter table nucleo_familiar.family_sync_state enable row level security;

create or replace function nucleo_familiar.is_family_member(target_family_id uuid)
returns boolean
language sql
security definer
stable
set search_path = nucleo_familiar, public
as $$
  select exists (
    select 1
    from nucleo_familiar.family_members fm
    where fm.family_id = target_family_id
      and fm.user_id = auth.uid()
  );
$$;

drop policy if exists "Members read own family" on nucleo_familiar.families;
create policy "Members read own family"
  on nucleo_familiar.families
  for select
  to authenticated
  using (nucleo_familiar.is_family_member(id));

drop policy if exists "Members update own family" on nucleo_familiar.families;
create policy "Members update own family"
  on nucleo_familiar.families
  for update
  to authenticated
  using (nucleo_familiar.is_family_member(id));

drop policy if exists "Members read family membership" on nucleo_familiar.family_members;
create policy "Members read family membership"
  on nucleo_familiar.family_members
  for select
  to authenticated
  using (nucleo_familiar.is_family_member(family_id) or user_id = auth.uid());

drop policy if exists "Members read sync state" on nucleo_familiar.family_sync_state;
create policy "Members read sync state"
  on nucleo_familiar.family_sync_state
  for select
  to authenticated
  using (nucleo_familiar.is_family_member(family_id));

drop policy if exists "Members upsert sync state" on nucleo_familiar.family_sync_state;
create policy "Members upsert sync state"
  on nucleo_familiar.family_sync_state
  for all
  to authenticated
  using (nucleo_familiar.is_family_member(family_id))
  with check (nucleo_familiar.is_family_member(family_id));

create or replace function nucleo_familiar.create_family_and_join(
  p_family_name text,
  p_display_name text,
  p_initial_state jsonb
)
returns uuid
language plpgsql
security definer
set search_path = nucleo_familiar, public
as $$
declare
  v_user_id uuid := auth.uid();
  v_family_id uuid;
begin
  if v_user_id is null then
    raise exception 'Debes iniciar sesión para crear una familia.';
  end if;

  insert into nucleo_familiar.families (name, invite_code, created_by)
  values (
    coalesce(nullif(trim(p_family_name), ''), 'Familia Andrés y Viviana'),
    upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
    v_user_id
  )
  returning id into v_family_id;

  insert into nucleo_familiar.family_members (family_id, user_id, role, display_name)
  values (v_family_id, v_user_id, 'owner', coalesce(nullif(trim(p_display_name), ''), 'Padre/Madre'))
  on conflict (family_id, user_id) do nothing;

  insert into nucleo_familiar.family_sync_state (family_id, state_json, updated_by, updated_at)
  values (v_family_id, p_initial_state, v_user_id, now())
  on conflict (family_id) do update
    set state_json = excluded.state_json,
        updated_by = excluded.updated_by,
        updated_at = now();

  return v_family_id;
end;
$$;

create or replace function nucleo_familiar.join_family_by_code(
  p_family_id uuid,
  p_display_name text
)
returns uuid
language plpgsql
security definer
set search_path = nucleo_familiar, public
as $$
declare
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Debes iniciar sesión para unirte a una familia.';
  end if;

  if not exists (select 1 from nucleo_familiar.families where id = p_family_id) then
    raise exception 'ID de familia inválido.';
  end if;

  insert into nucleo_familiar.family_members (family_id, user_id, role, display_name)
  values (p_family_id, v_user_id, 'parent', coalesce(nullif(trim(p_display_name), ''), 'Padre/Madre'))
  on conflict (family_id, user_id) do nothing;

  return p_family_id;
end;
$$;

revoke all on all tables in schema nucleo_familiar from public, anon;
revoke all on all sequences in schema nucleo_familiar from public, anon;
revoke all on all functions in schema nucleo_familiar from public, anon;

grant select, insert, update, delete on all tables in schema nucleo_familiar to authenticated, service_role;
grant usage, select on all sequences in schema nucleo_familiar to authenticated, service_role;
grant execute on all functions in schema nucleo_familiar to authenticated, service_role;

alter default privileges in schema nucleo_familiar
  grant select, insert, update, delete on tables to authenticated, service_role;
alter default privileges in schema nucleo_familiar
  grant usage, select on sequences to authenticated, service_role;
alter default privileges in schema nucleo_familiar
  grant execute on functions to authenticated, service_role;

-- Realtime en family_sync_state (idempotente)
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'nucleo_familiar'
      and tablename = 'family_sync_state'
  ) then
    alter publication supabase_realtime add table nucleo_familiar.family_sync_state;
  end if;
end $$;

notify pgrst, 'reload schema';
