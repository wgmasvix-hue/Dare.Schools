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

## Status

Initial product foundation and discovery experience. Authentication, live resource ingestion, AI tutoring, school management and production data services are not yet connected.

## Central book storage

DARE Schools reads its school bookshelf from the authoritative DARE Digital Library (DSpace). Books are uploaded once to DSpace; DARE Schools searches the live repository through a server-side Next.js route and links learners to the DSpace item record. It does not copy repository PDFs into the Vercel deployment or create a second book store.

- Public repository: `https://library.dare.co.zw`
- REST API: `https://library.dare.co.zw/server/api`
- School bookshelf: `/library`
- Server-side configuration: `DARE_DSPACE_API_URL` (defaults to the production DARE API)
- Staff submissions: use the DSpace librarian workspace at `https://library.dare.co.zw/workspace`

The repository controls item permissions, file access, embargoes and rights. Only upload books that are openly licensed, public domain, institutionally authorised, or otherwise properly licensed. The school-level and subject filters currently search the indexed DSpace text; consistent curriculum filtering requires librarians to add and maintain grade/form and subject metadata on each relevant DSpace record.
