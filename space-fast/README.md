# Applity on Spacefast

The Applity course platform as a Spacefast full-stack app. It replaces the
WordPress plugin (`wp/applity`) and theme (`wp/applity-theme`): Spacefast does
not run uploaded PHP, so the backend is TypeScript under `sp/`.

The demo at [applity.com](https://applity.com) runs this app on Spacefast.

## Deploy your own

You need Node 22.19 or newer and a [Spacefast](https://spacefast.com) account.

```bash
npm install && npm --prefix frontend install
npx spacefast login     # opens the browser to sign in
npm run deploy          # builds everything and publishes
```

The first deploy creates a new Space in your account and prints its live URL.
Later deploys update that Space: the link is kept in `.spacefast/`, which is
not committed. Add `-- --team <team>` to publish into a specific team.

A new Space is private. Open it with `npx spacefast open`, and change who can
see it in the Space's Share settings.

## Layout

| Path | What it holds |
| --- | --- |
| `sp/schema.ts` | Every table: course content, per-user progress, the language switches |
| `sp/api/*.ts` | The server operations the app calls (one per old REST route) |
| `sp/lib/*.ts` | Shared logic: content reads, progress and grades, profiles and roles |
| `sp/app/` | The page shell that serves the React app at every URL, and the sign-in page |
| `sp/_generated/` | Written by the build. Commit it, never edit it. `migrations/` is the database history |
| `seeds/` | The course, challenge and badge sources, as in the plugin |
| `content/` | One JSON record per file, generated from `seeds/`. Imported into the database on publish |
| `scripts/build-content.mjs` | Turns `seeds/` into `content/` |
| `frontend/` | The React app. Its build goes to `public/app/` |
| `public/` | Static files, served from the site root |

## Commands

```bash
npm install && npm --prefix frontend install

npm run import-courses   # seeds/ → content/, after any seed change
npm run build:frontend   # frontend/ → public/app/, after any frontend change
npm run check            # config, schema and server code
npm run dev              # local WordPress with the app, on http://localhost:8788
npm run deploy           # all of the above builds, then publish
```

Locally, sign in at `/wp-login.php` as `admin` / `spacepress-test-admin`
(an Applity admin), or create a student with
`npx spacepress wp user create <login> <email> --role=subscriber --user_pass=<password>`.

## Migrations and seed data

Schema changes need no hand-written SQL. Edit `sp/schema.ts`, run a build
(`npm run dev` or `npx spacepress build`), and commit the new folder under
`sp/_generated/migrations/`. Migrations only add: a removed field keeps its
column.

Seed data follows the plugin's flow. Edit `seeds/`, run
`npm run import-courses`, and publish. The first request after a publish
imports new and changed records. Two things to know:

- A record removed from `seeds/` stays in the database. Delete it in the
  content dashboard.
- A record edited on the site keeps the site's version.

Record ids come from slugs (`zr_` + a hash of `<kind>:<slug>`), so renaming a
slug creates a new record instead of renaming the old one.

## What changed from the plugin

- **Sign-in.** Accounts are Sign in with Spacefast. Username and password
  signup, forgot password and reset password are gone, and so are the demo
  password users from `wp applity seed`.
- **Roles.** Editors and admins of the Space are Applity admins. Everyone else
  is a student until an admin runs `setUserRole` to make them a teacher.
- **Rust.** The plugin compiled Rust on the server with `rustc`. Spacefast has
  no compiler to call, so Rust is off by default and the Rust course is hidden.
- **Steps** are stored inside their lesson. A step's id is
  `<lesson id>-<position>`.
- **XP and streak** live in the `profiles` table, not in user meta.
- **Module challenge scores** are held to the challenge's `maxScore`. The
  plugin added whatever score the browser sent to the user's XP.
- **Playground language switches** now follow the server's settings. The plugin
  sent them in a shape the app could not read.

## Server operations

Each is served at `/wp-json/spacepress/v1/actions/<name>` (POST, JSON body,
answer in `data`). All need a signed-in user except `config`.

| Was | Now |
| --- | --- |
| `GET /auth/me` | `me` |
| `GET /config` | `config` |
| `GET /courses`, `/courses/:id` | `listCourses`, `getCourse` |
| `GET /lessons/:id`, `/lessons/:id/steps` | `getLesson`, `getLessonSteps` |
| `POST /progress/lesson` | `updateLessonProgress` |
| `GET /progress/course/:id` | `getCourseProgress` |
| `POST /progress/step/:id/complete`, `/attempt-failed` | `completeStep`, `stepAttemptFailed` |
| `GET /progress/steps/:lessonId` | `getStepProgress` |
| `POST /progress/challenge/:id/submit` | `submitModuleChallenge` |
| `GET /challenges`, `/challenges/:id` | `listChallenges`, `getChallenge` |
| `POST /challenges/:id/submit` | `submitChallenge` |
| `GET /challenges/:id/submissions`, `/:sid` | `listSubmissions`, `getSubmission` |
| `GET /trainings`, `/trainings/:id` | `listTrainings`, `getTraining` |
| `GET /grades/course/:id` | `getGrades` |
| `POST /invitations`, `/invitations/accept` | `createInvitation`, `acceptInvitation` |
| `GET /invitations/students` | `teacherStudents` |
| new | `updateProfile`, `setUserRole` |
