-- AULA DIGITAL: esquema inicial. Ejecutar en Supabase SQL Editor.
-- Revisar políticas y probarlas con cuentas de estudiante/docente antes de producción.
create extension if not exists pgcrypto;

create type public.user_role as enum ('student','teacher','admin');
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null,
 role public.user_role not null default 'student',
 created_at timestamptz not null default now()
);
create table public.courses (
 id uuid primary key default gen_random_uuid(),
 name text not null unique,
 level text not null,
 sort_order int not null default 0
);
create table public.subjects (
 id uuid primary key default gen_random_uuid(),
 name text not null unique,
 description text
);
create table public.resources (
 id uuid primary key default gen_random_uuid(),
 course_id uuid references public.courses(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete cascade,
 title text not null,
 resource_type text not null check(resource_type in ('video','book','link','document','game')),
 url text not null,
 description text,
 is_published boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.enrollments (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.profiles(id) on delete cascade,
 course_id uuid not null references public.courses(id) on delete cascade,
 created_at timestamptz not null default now(),
 unique(student_id,course_id)
);
create table public.assignments (
 id uuid primary key default gen_random_uuid(),
 course_id uuid references public.courses(id) on delete cascade,
 subject_id uuid references public.subjects(id) on delete cascade,
 title text not null,
 instructions text,
 due_at timestamptz,
 published boolean not null default false
);
create table public.grades (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.profiles(id) on delete cascade,
 subject_id uuid not null references public.subjects(id),
 course_id uuid not null references public.courses(id),
 score numeric(5,2) not null check(score between 0 and 100),
 recorded_at timestamptz not null default now()
);
create table public.certificates (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.profiles(id) on delete cascade,
 course_id uuid references public.courses(id),
 subject_id uuid references public.subjects(id),
 certificate_type text not null check(certificate_type in ('subject','course')),
 verification_code text not null unique default encode(gen_random_bytes(8),'hex'),
 issued_at timestamptz not null default now(),
 check ((certificate_type='subject' and subject_id is not null) or (certificate_type='course' and course_id is not null))
);

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.subjects enable row level security;
alter table public.resources enable row level security;
alter table public.enrollments enable row level security;
alter table public.assignments enable row level security;
alter table public.grades enable row level security;
alter table public.certificates enable row level security;

-- Helper: el usuario solo puede leer su perfil. Roles elevados se asignan manualmente
-- desde un entorno administrativo seguro; nunca desde el navegador del estudiante.
create policy "profile read self" on public.profiles for select to authenticated using (id=auth.uid());
create policy "profile insert self student" on public.profiles for insert to authenticated with check (id=auth.uid() and role='student');
create policy "courses readable" on public.courses for select to authenticated using (true);
create policy "subjects readable" on public.subjects for select to authenticated using (true);
create policy "published resources readable" on public.resources for select to authenticated using (is_published=true);
create policy "student reads own enrollments" on public.enrollments for select to authenticated using (student_id=auth.uid());
create policy "published assignments readable" on public.assignments for select to authenticated using (published=true);
create policy "student reads own grades" on public.grades for select to authenticated using (student_id=auth.uid());
create policy "student reads own certificates" on public.certificates for select to authenticated using (student_id=auth.uid());

-- Importante: no se habilitan escrituras desde el cliente para notas, diplomas o roles.
-- Implementar endpoints/funciones de servidor y políticas de docentes antes de producción.
