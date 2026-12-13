-- ============================================================================
-- NÚCLEO FAMILIAR — Esquema SQL para Supabase (PostgreSQL + RLS)
-- Diseñado para sincronización segura entre dos padres (Andrés y Viviana)
-- Incluye historial clínico veterinario completo (Mara, Arya y Micaela)
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Familias y miembros autenticados
create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Núcleo Familiar (Andrés y Viviana)',
  created_at timestamptz not null default now()
);

create table if not exists public.family_members (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null, -- 'Andrés' | 'Viviana'
  role text not null default 'parent',
  created_at timestamptz not null default now(),
  unique (family_id, user_id)
);

-- Función auxiliar para políticas RLS basadas en membresía familiar
create or replace function public.is_family_member(target_family_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.family_members fm
    where fm.family_id = target_family_id
      and fm.user_id = auth.uid()
  );
$$;

-- 2. Hijos (Mariana y Segundo Bebé)
create table if not exists public.children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  name text not null,
  nickname text,
  birth_date date,
  due_date date,
  status text not null check (status in ('born', 'expecting')),
  avatar_emoji text not null default '🌱',
  notes text,
  health_profile jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2b. Vacunas PAI Colombia por hijo
create table if not exists public.child_vaccines (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  child_id uuid not null references public.children(id) on delete cascade,
  age_stage text not null,
  name text not null,
  protects_against text not null default '',
  applied boolean not null default false,
  applied_date date,
  notes text,
  updated_at timestamptz not null default now()
);

-- 2c. Controles de crecimiento y percentiles OMS
create table if not exists public.child_growth_logs (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  child_id uuid not null references public.children(id) on delete cascade,
  log_date date not null,
  age_label text not null,
  weight_kg numeric(5,2),
  height_cm numeric(5,1),
  head_circumference_cm numeric(5,1),
  weight_percentile text,
  height_percentile text,
  notes text,
  created_at timestamptz not null default now()
);

-- 3. Mascotas (Mara, Arya, Micaela)
create table if not exists public.pets (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  name text not null,
  species text not null check (species in ('dog', 'cat')),
  sex text not null default 'Hembra' check (sex in ('Hembra', 'Macho')),
  sterilized text not null default 'pendiente_confirmar'
    check (sterilized in ('si', 'no', 'pendiente_confirmar')),
  birth_date date not null,
  approximate_age_years numeric(4,1) not null,
  birth_year_estimate integer not null,
  is_senior boolean not null default false,
  weight_kg numeric(5,2) not null,
  weight_display text not null default '',
  breed_or_type text not null,
  temperament text,
  child_safety_notes text,
  active_alerts jsonb not null default '[]'::jsonb,
  coexistence_protocol jsonb not null default '{}'::jsonb,
  senior_pain_checklist jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 4. Registros preventivos de salud animal (peso, vacunas, desparasitación, visitas, dolor)
create table if not exists public.pet_health_logs (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  pet_id uuid not null references public.pets(id) on delete cascade,
  type text not null check (type in ('weight', 'vaccine', 'deworming', 'vet_visit', 'pain_check')),
  log_date date not null,
  title text not null,
  value text,
  next_due_date date,
  notes text,
  created_at timestamptz not null default now()
);

-- 4b. Línea de tiempo clínica veterinaria (laboratorios, ecografías, Rx, histopatología, cirugías)
create table if not exists public.pet_clinical_timeline (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  pet_id uuid not null references public.pets(id) on delete cascade,
  event_date date not null,
  type text not null check (type in ('lab', 'imaging', 'histopathology', 'surgery', 'exam', 'vet_visit')),
  title text not null,
  summary text not null,
  key_metrics text[] not null default '{}',
  weight_at_date text,
  created_at timestamptz not null default now()
);

-- 4c. Checklist de pendientes clínicos por documentar
create table if not exists public.pet_pending_checks (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  pet_id uuid not null references public.pets(id) on delete cascade,
  prompt text not null,
  completed boolean not null default false,
  answer_note text not null default '',
  updated_at timestamptz not null default now()
);

-- 5. Bitácora de evolución y autoevaluación parental
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  author text not null check (author in ('Andrés', 'Viviana', 'Ambos')),
  context text not null check (context in ('Mariana', 'Segundo Bebé', 'Pareja/Yo', 'Mascotas', 'Familia Extensa')),
  category text not null check (
    category in (
      'rabieta_regulacion',
      'hito_autonomia',
      'conflicto_familiar',
      'autoevaluacion_parental',
      'sueno_alimentacion',
      'bienestar_animal',
      'pareja'
    )
  ),
  title text not null,
  description text not null,
  parental_calm_level smallint not null check (parental_calm_level between 1 and 5),
  screen_time_check boolean default false,
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- 6. Manual Vivo de Acuerdos Familiares (Markdown editable)
create table if not exists public.manual_sections (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  slug text not null check (
    slug in (
      'filosofia_valores',
      'tecnologia',
      'alimentacion_sueno',
      'disciplina',
      'prevencion_autonomia',
      'familia_extensa'
    )
  ),
  title text not null,
  subtitle text not null default '',
  content_markdown text not null,
  updated_by text not null check (updated_by in ('Andrés', 'Viviana', 'Ambos')),
  updated_at timestamptz not null default now(),
  unique (family_id, slug)
);

-- 7. Revisión Trimestral
create table if not exists public.quarterly_reviews (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  quarter_label text not null, -- ej. '2026 Q4'
  items jsonb not null default '[]'::jsonb,
  next_quarter_agreements text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (family_id, quarter_label)
);

-- 8. Historial del Asesor Situacional IA
create table if not exists public.advisor_consultations (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  author text not null check (author in ('Andrés', 'Viviana', 'Ambos')),
  context text not null,
  situation text not null,
  response_json jsonb not null,
  created_at timestamptz not null default now()
);

-- 9. Estado sincronizado en tiempo real entre dispositivos (Andrés y Viviana)
-- Incluye rutinas flexibles, espacio de Mariana, biblioteca familiar y entrenamiento de mascotas
create table if not exists public.family_sync_state (
  family_id uuid primary key references public.families(id) on delete cascade,
  state_json jsonb not null,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

-- 10. Tablas normalizadas opcionales para consultas analíticas de biblioteca y entrenamiento
create table if not exists public.family_library_items (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  kind text not null check (kind in ('book', 'movie')),
  stage_or_category text not null,
  title text not null,
  author_or_director text,
  status text not null default 'por_leer' check (status in ('por_leer', 'en_curso', 'completado')),
  personal_note text,
  updated_at timestamptz not null default now()
);

create table if not exists public.pet_training_goals (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  pet_names text not null,
  objective text not null,
  technique text not null,
  status text not null default 'pendiente' check (status in ('pendiente', 'en_curso', 'logrado')),
  notes text,
  updated_at timestamptz not null default now()
);

-- Función RPC para crear una familia nueva o unirse por código de invitación (family_id)
create or replace function public.create_family_and_join(
  p_family_name text,
  p_display_name text,
  p_initial_state jsonb
)
returns uuid
language plpgsql
security definer
as $$
declare
  v_family_id uuid;
begin
  insert into public.families (name)
  values (coalesce(nullif(trim(p_family_name), ''), 'Núcleo Familiar'))
  returning id into v_family_id;

  insert into public.family_members (family_id, user_id, display_name, role)
  values (v_family_id, auth.uid(), coalesce(nullif(trim(p_display_name), ''), 'Andrés'), 'parent');

  insert into public.family_sync_state (family_id, state_json, updated_by)
  values (v_family_id, p_initial_state, auth.uid());

  return v_family_id;
end;
$$;

create or replace function public.join_family_by_code(
  p_family_id uuid,
  p_display_name text
)
returns uuid
language plpgsql
security definer
as $$
begin
  if not exists (select 1 from public.families where id = p_family_id) then
    raise exception 'Código de familia no encontrado';
  end if;

  insert into public.family_members (family_id, user_id, display_name, role)
  values (p_family_id, auth.uid(), coalesce(nullif(trim(p_display_name), ''), 'Viviana'), 'parent')
  on conflict (family_id, user_id) do update
    set display_name = excluded.display_name;

  return p_family_id;
end;
$$;

-- Habilitar Realtime en family_sync_state
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'family_sync_state'
  ) then
    alter publication supabase_realtime add table public.family_sync_state;
  end if;
end $$;

-- Índices para consultas rápidas
create index if not exists idx_journal_family_date on public.journal_entries (family_id, created_at desc);
create index if not exists idx_child_growth_date on public.child_growth_logs (child_id, log_date desc);
create index if not exists idx_pet_logs_pet_date on public.pet_health_logs (pet_id, log_date desc);
create index if not exists idx_pet_timeline_pet_date on public.pet_clinical_timeline (pet_id, event_date desc);
create index if not exists idx_pet_pending_pet on public.pet_pending_checks (pet_id, completed);
create index if not exists idx_advisor_family_date on public.advisor_consultations (family_id, created_at desc);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.families enable row level security;
alter table public.family_members enable row level security;
alter table public.children enable row level security;
alter table public.child_vaccines enable row level security;
alter table public.child_growth_logs enable row level security;
alter table public.family_sync_state enable row level security;
alter table public.family_library_items enable row level security;
alter table public.pet_training_goals enable row level security;
alter table public.pets enable row level security;
alter table public.pet_health_logs enable row level security;
alter table public.pet_clinical_timeline enable row level security;
alter table public.pet_pending_checks enable row level security;
alter table public.journal_entries enable row level security;
alter table public.manual_sections enable row level security;
alter table public.quarterly_reviews enable row level security;
alter table public.advisor_consultations enable row level security;

create policy "Members read own family" on public.families
  for select using (public.is_family_member(id));

create policy "Members read own family roster" on public.family_members
  for select using (public.is_family_member(family_id));

create policy "Members manage children" on public.children
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage child vaccines" on public.child_vaccines
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage child growth logs" on public.child_growth_logs
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage family sync state" on public.family_sync_state
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage family library items" on public.family_library_items
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage pet training goals" on public.pet_training_goals
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage pets" on public.pets
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage pet health logs" on public.pet_health_logs
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage pet clinical timeline" on public.pet_clinical_timeline
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage pet pending checks" on public.pet_pending_checks
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage journal entries" on public.journal_entries
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage manual sections" on public.manual_sections
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage quarterly reviews" on public.quarterly_reviews
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));

create policy "Members manage advisor consultations" on public.advisor_consultations
  for all using (public.is_family_member(family_id))
  with check (public.is_family_member(family_id));
