# DARE Schools

An independent, mobile-first digital learning library for Zimbabwean primary and secondary schools.

## Product scope

- Primary: Grade 1–7
- Secondary: Form 1–6
- Curriculum-organised discovery for Zimbabwean learners and teachers
- Free books and audiobooks now; past papers, textbooks and notes once the school has the rights to share them
- Teacher and school workspaces (incremental delivery)
- No AI tutor for now: Bernice is only for people aged 18 and over, so never link to it from this site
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

### Before opening accounts

Accounts, teacher lessons and live classes let adults and children meet, so they stay closed until `NEXT_PUBLIC_CHILD_SAFETY_CHECKED` is `yes`. Connecting the database alone does not open them. These protections are **not built yet**:

- Ask a parent or guardian for consent before keeping any information about a child under 18, as Zimbabwe's Cyber and Data Protection Act requires. Get legal advice on registering with POTRAZ and appointing a data protection officer.
- Check every teacher's identity, qualifications, references and police clearance, not only what they type in the application.
- Review each lesson and class before children see it. An approved teacher can currently publish alone, and can change a lesson afterwards.
- Hide a suspended teacher's lessons and classes. They currently stay visible.
- Stop unknown adults joining children's classes. Anyone who signs up counts as a learner and can get a meeting link at once.
- Check meeting links in the database. Only the web page checks them now.
- Agree class rules: a second adult or a recording, no private messages, and a waiting room.
- Name a trained person who reads safety reports every day, and publish how to reach them.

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

## The book list

The library is one file, `src/data/books.json`. Search runs in the browser, so it needs no server and the list works offline. Opening a book needs a connection.

The first books are free classics from Project Gutenberg and recordings from LibriVox, chosen from the DARE Digital Library's lists. Except for African Myths (audio only), Calculus Made Easy and Relativity, their texts were scanned for racist words and unsuitable content; some were left out and others carry a note. The suggested forms need review by a teacher.

### Where the other materials come from

| Shelf | Source | Licence | Checked |
| --- | --- | --- | --- |
| `shona-ndebele` | [African Storybook](https://www.africanstorybook.org/), only stories it marks as approved | CC BY 4.0, two are CC BY-NC 3.0 | Text of each story read by Claude, not by a ChiShona or isiNdebele speaker. Stories about war, an abandoned child or a stranger with a baby were left out |
| `picture-books` | [Book Dash](https://bookdash.org/books/) | CC BY 4.0 | Descriptions only |
| `textbooks` | [Siyavula](https://www.siyavula.com/read), [OpenStax](https://openstax.org/) | Open licences, except Siyavula's two computer subjects, which are free to read only | Opens without an account; one chapter page of each |
| `activities` | [PhET](https://phet.colorado.edu/) | Free to use | Each page opens |

We link to these websites and copy nothing. `lang` (`sn` or `nd`) marks a title in ChiShona or isiNdebele. A Zimbabwean speaker and a teacher still need to review these shelves.

### Cambridge past papers

The `cambridge` shelf links to each subject's official past-paper page. Never copy Cambridge papers into this project: Cambridge [does not allow them on any other website](https://help.cambridgeinternational.org/hc/en-gb/articles/203544371-Can-I-reproduce-Cambridge-past-examination-papers-on-the-school-s-website-my-website). Syllabus codes change, so check the links each year.

### Add a book, past paper or notes

1. Make sure you have the right to share it. ZIMSEC papers and most textbooks need permission from their owner.
2. If you have the file, put it in `public/materials/`, for example `public/materials/form-2-algebra.pdf`. If it is on another website, use its `https://` address.
3. Add one entry to `src/data/books.json`:

   ```json
   {"id":"form-2-algebra","title":"Form 2 algebra notes","authors":"T. Moyo","year":2027,"shelf":"notes","about":"Worked examples on simple equations.","from":"Form 1","read":"/materials/form-2-algebra.pdf"}
   ```

   - `shelf`: `past-papers`, `shona-ndebele`, `picture-books`, `textbooks`, `notes`, `african-stories`, `stories`, `plays-poems`, `real-lives`, `learn`, `activities` or `cambridge`. An empty shelf stays hidden and appears with its first book.
   - `from`: `Form 1` to `Form 5`. Leave it out if the book suits primary learners.
   - Optional: `note` (what an adult should know first), `listen` (audiobook link) and `listenMinutes`.
4. Run `npm test`. It names any entry with a missing detail or file.

## Child safety

- `/safety`: help for children (Childline Zimbabwe, 116), advice, and what this site does. A reporting contact still has to be added there and on `/privacy`.
- The first link to another website in each visit shows a short safety reminder (`leaving-notice.tsx`).
- `next.config.ts` stops browsers loading anything from other websites, so adverts, trackers and outside pictures do not work here.
- `tests/safety.test.mjs` fails if someone links to Bernice or adds a book from a website that has not been approved.

## Learning core

- `/library`: search by words, shelf, and books for primary school. Filters live in the URL, so links can be shared.
- `/bookshelf`: books saved on the learner's device. The list works offline; opening a book still needs a connection.
- `/exams`: O-Level topic checklists for Mathematics, Combined Science and English, with progress kept on the device. The topics are a general guide and need review by a teacher against the ZIMSEC syllabus.

Run the book list tests with `npm test` (Node 22.18 or later).
