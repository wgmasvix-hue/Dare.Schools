# DARE Schools

An independent, mobile-first digital learning library for Zimbabwean primary and secondary schools.

## Product scope

- Primary: Grade 1–7
- Secondary: Form 1–6
- Curriculum-organised discovery for Zimbabwean learners and teachers
- Books, notes, revision resources, past-paper catalogue, reading and science activities
- Teacher and school workspaces (incremental delivery)
- AI study support through a secure server-side provider integration (never expose API keys in the browser)
- Offline-friendly progressive web app foundations

## Stack

- Next.js App Router + TypeScript
- React
- CSS design system
- Supabase is planned for independent authentication, database and storage; no credentials are committed.

## Run locally

```bash
npm install
npm run dev
```

## Environment variables (planned)

See `.env.example`. Keep secrets server-side and configure them in the hosting provider, never in public client variables.

## Content integrity

Only publish resources that are openly licensed, public domain, institutionally authorised, or otherwise properly licensed. Record source, licence, level, subject and review status for every item. Past-paper answer keys and marking guides must be clearly labelled as official, teacher-created, or community-contributed.

## Teacher and online learning foundation

The teacher and learner experience is implemented behind a Supabase backend:

- `/auth` — learner sign-up and sign-in (new accounts default to learner).
- `/teacher` — teacher application with qualifications, subjects and grades/forms.
- `/teacher/classes` — approved teachers schedule online lessons using Google Meet, Zoom or Microsoft Teams links.
- `/lessons` — public catalogue of published teacher-created lessons.
- `/learn` — learner hub to discover verified teachers and upcoming live classes.
- `/classes` — online learning entry page.

### Supabase setup required before accounts become operational

1. Create a Supabase project for DARE Schools.
2. Run migrations in order from `supabase/migrations/` using the Supabase SQL editor.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel for Production, Preview and Development.
4. Enable email authentication and configure the production site URL and allowed redirect URLs.
5. Review teacher applications and approve qualified teachers by changing `teacher_profiles.verification_status` to `approved` in the trusted Supabase admin console. Never expose the service-role key in browser code.
6. Configure an official teacher verification and child-safety review process before inviting real learners.

Live video is provided by a teacher's Google Meet, Zoom or Microsoft Teams room. Meeting URLs are stored separately and protected by row-level security so they are visible only to the teacher and enrolled learners. A dedicated embedded video provider can be added later.

The migrations enforce learner-default sign-up, verified-teacher publishing, and enrolment-protected meeting links. Admin verification currently requires the trusted Supabase dashboard; there is no public self-approval route.

## Status

The frontend and database schema foundation are committed. Accounts, teacher applications, lessons, enrolments and online-class scheduling remain inactive until the Supabase project is provisioned, migrations are applied and Vercel environment variables are configured.

## Central book storage

DARE Schools reads its school bookshelf from the authoritative DARE Digital Library (DSpace). Books are uploaded once to DSpace; DARE Schools searches the live repository through a server-side Next.js route and links learners to the DSpace item record. It does not copy repository PDFs into the Vercel deployment or create a second book store.

- Public repository: `https://library.dare.co.zw`
- REST API: `https://library.dare.co.zw/server/api`
- School bookshelf: `/library`
- Server-side configuration: `DARE_DSPACE_API_URL` (defaults to the production DARE API)
- Staff submissions: use the DSpace librarian workspace at `https://library.dare.co.zw/workspace`

The repository controls item permissions, file access, embargoes and rights. Only upload books that are openly licensed, public domain, institutionally authorised, or otherwise properly licensed. The school-level, subject and resource-type filters search the indexed DSpace text using the terms in `src/lib/catalogue.ts`; consistent curriculum filtering requires librarians to add and maintain grade/form and subject metadata on each relevant DSpace record.

The search API must be reachable by servers. If `library.dare.co.zw` sits behind a bot check, allow `/server/api` through it, otherwise every search returns a 502.

## Learning core

- `/library`: search by words, resource type, grade or form, and subject. Filters live in the URL, so links can be shared.
- `/bookshelf`: books saved on the learner's device. The list works offline; opening a book still needs a connection.
- `/exams`: O-Level topic checklists for Mathematics, Combined Science and English, with progress kept on the device. The topics are a general guide and need review by a teacher against the ZIMSEC syllabus.

Run the catalogue tests with `npm test` (Node 22.18 or later).
