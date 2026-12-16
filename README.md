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
