-- DARE Schools: learner, teacher, lessons and live-class foundation.
-- Run in the Supabase SQL editor after creating a project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  account_role text not null default 'learner' check (account_role in ('learner','parent','teacher','admin')),
  school_name text,
  grade_level text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.teacher_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  bio text not null default '',
  subjects text[] not null default '{}',
  levels text[] not null default '{}',
  qualifications text not null default '',
  experience_years integer not null default 0 check (experience_years between 0 and 60),
  verification_status text not null default 'pending' check (verification_status in ('pending','approved','rejected','suspended')),
  verification_notes text,
  applied_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 140),
  description text not null default '',
  subject text not null,
  level text not null,
  topic text not null default '',
  learning_objectives text[] not null default '{}',
  lesson_content text not null default '',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  title text not null,
  resource_url text not null,
  resource_type text not null default 'link' check (resource_type in ('link','document','video')),
  created_at timestamptz not null default now()
);

create table if not exists public.live_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  description text not null default '',
  subject text not null,
  level text not null,
  starts_at timestamptz not null,
  duration_minutes integer not null default 45 check (duration_minutes between 15 and 180),
  meeting_url text not null,
  status text not null default 'scheduled' check (status in ('scheduled','cancelled','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.class_enrolments (
  id uuid primary key default gen_random_uuid(),
  live_class_id uuid not null references public.live_classes(id) on delete cascade,
  learner_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'enrolled' check (status in ('enrolled','cancelled','attended')),
  created_at timestamptz not null default now(),
  unique(live_class_id, learner_id)
);

create index if not exists lessons_public_discovery_idx on public.lessons(status, level, subject, published_at desc);
create index if not exists live_classes_discovery_idx on public.live_classes(status, starts_at);
create index if not exists enrolments_learner_idx on public.class_enrolments(learner_id, created_at desc);

-- New sign-ups are learners by default. Elevated roles are never accepted from client metadata.
create or replace function public.handle_new_school_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, display_name, account_role)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name',''), 'learner')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_school_user_created on auth.users;
create trigger on_school_user_created after insert on auth.users
for each row execute procedure public.handle_new_school_user();

alter table public.profiles enable row level security;
alter table public.teacher_profiles enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_resources enable row level security;
alter table public.live_classes enable row level security;
alter table public.class_enrolments enable row level security;

create or replace function public.is_approved_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.teacher_profiles t
    where t.user_id = auth.uid() and t.verification_status = 'approved'
  );
$$;

create policy "profiles readable by owner" on public.profiles for select to authenticated using (id = auth.uid());
create policy "profiles insert by owner" on public.profiles for insert to authenticated with check (id = auth.uid() and account_role in ('learner','parent'));
create policy "profiles update by owner" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid() and account_role in ('learner','parent'));

create policy "teacher directory approved only" on public.teacher_profiles for select to anon, authenticated using (verification_status = 'approved' or user_id = auth.uid());
create policy "teacher apply own account" on public.teacher_profiles for insert to authenticated with check (user_id = auth.uid() and verification_status = 'pending');
create policy "teacher update own pending profile" on public.teacher_profiles for update to authenticated using (user_id = auth.uid() and verification_status in ('pending','rejected')) with check (user_id = auth.uid() and verification_status = 'pending');

create policy "published lessons public and drafts private" on public.lessons for select to anon, authenticated using (status = 'published' or teacher_id = auth.uid());
create policy "approved teachers create lessons" on public.lessons for insert to authenticated with check (teacher_id = auth.uid() and public.is_approved_teacher());
create policy "teachers update own lessons" on public.lessons for update to authenticated using (teacher_id = auth.uid() and public.is_approved_teacher()) with check (teacher_id = auth.uid() and public.is_approved_teacher());
create policy "teachers delete own drafts" on public.lessons for delete to authenticated using (teacher_id = auth.uid() and status = 'draft' and public.is_approved_teacher());

create policy "lesson resources follow lesson visibility" on public.lesson_resources for select to anon, authenticated using (
  exists (select 1 from public.lessons l where l.id = lesson_id and (l.status = 'published' or l.teacher_id = auth.uid()))
);
create policy "approved lesson owners manage resources" on public.lesson_resources for all to authenticated using (
  exists (select 1 from public.lessons l where l.id = lesson_id and l.teacher_id = auth.uid() and public.is_approved_teacher())
) with check (
  exists (select 1 from public.lessons l where l.id = lesson_id and l.teacher_id = auth.uid() and public.is_approved_teacher())
);

create policy "scheduled classes public directory" on public.live_classes for select to anon, authenticated using (status = 'scheduled' or teacher_id = auth.uid());
create policy "approved teachers schedule classes" on public.live_classes for insert to authenticated with check (teacher_id = auth.uid() and public.is_approved_teacher());
create policy "teachers update own classes" on public.live_classes for update to authenticated using (teacher_id = auth.uid() and public.is_approved_teacher()) with check (teacher_id = auth.uid() and public.is_approved_teacher());
create policy "teachers delete own classes" on public.live_classes for delete to authenticated using (teacher_id = auth.uid() and public.is_approved_teacher());

create policy "learner sees own enrolments and teacher sees class enrolments" on public.class_enrolments for select to authenticated using (
  learner_id = auth.uid() or exists (select 1 from public.live_classes c where c.id = live_class_id and c.teacher_id = auth.uid())
);
create policy "learners enrol themselves" on public.class_enrolments for insert to authenticated with check (
  learner_id = auth.uid() and exists (select 1 from public.profiles p where p.id = auth.uid() and p.account_role in ('learner','parent'))
);
create policy "learner cancels own enrolment" on public.class_enrolments for update to authenticated using (learner_id = auth.uid()) with check (learner_id = auth.uid());

grant usage on schema public to anon, authenticated;
grant select on public.teacher_profiles, public.lessons, public.lesson_resources, public.live_classes to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.teacher_profiles to authenticated;
grant select, insert, update, delete on public.lessons, public.lesson_resources, public.live_classes to authenticated;
grant select, insert, update on public.class_enrolments to authenticated;
grant execute on function public.is_approved_teacher() to anon, authenticated;
