-- Fix: the original policy compared e.live_class_id with an unqualified live_class_id,
-- which Postgres resolved to the same enrolment column. A learner enrolled in any class
-- could therefore read every class's meeting link. Qualify the outer column explicitly.
drop policy if exists "teacher and enrolled learners access meeting link" on public.live_class_access;
create policy "teacher and enrolled learners access meeting link" on public.live_class_access
for select to authenticated using (
  teacher_id = auth.uid()
  or exists (
    select 1 from public.class_enrolments e
    where e.live_class_id = live_class_access.live_class_id
      and e.learner_id = auth.uid()
      and e.status = 'enrolled'
  )
);
