-- Keep meeting URLs private: only the teacher and enrolled learners can read them.
alter table public.live_classes drop column if exists meeting_url;
create table if not exists public.live_class_access (
  live_class_id uuid primary key references public.live_classes(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  meeting_url text not null,
  created_at timestamptz not null default now()
);
alter table public.live_class_access enable row level security;
create policy "teacher and enrolled learners access meeting link" on public.live_class_access
for select to authenticated using (
  teacher_id = auth.uid()
  or exists (
    select 1 from public.class_enrolments e
    where e.live_class_id = live_class_id
      and e.learner_id = auth.uid()
      and e.status = 'enrolled'
  )
);
create policy "approved teacher creates private meeting link" on public.live_class_access
for insert to authenticated with check (
  teacher_id = auth.uid()
  and public.is_approved_teacher()
  and exists (select 1 from public.live_classes c where c.id = live_class_id and c.teacher_id = auth.uid())
);
create policy "approved teacher updates private meeting link" on public.live_class_access
for update to authenticated using (teacher_id = auth.uid() and public.is_approved_teacher())
with check (teacher_id = auth.uid() and public.is_approved_teacher());
grant select, insert, update on public.live_class_access to authenticated;
