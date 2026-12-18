# Applity — WordPress Port

<img width="2048" height="906" alt="1780229776775" src="https://github.com/user-attachments/assets/60d555a6-7980-40aa-90d3-a6c5434085b3" />


A WordPress theme + plugin that runs the Applity learn-to-code app inside WordPress, powered by `@wordpress/env` (Docker). The React SPA from `../client` lives inside the theme; the Express backend from `../server` is reimplemented as a WP plugin (CPTs, custom tables, REST API).

```
package.json              ← root: proxies every command into wp/ and wp/applity-theme/
wp/
├── .wp-env.json          ← wp-env config (ports, plugins, themes)
├── package.json          ← wp-env scripts (called by root)
├── applity/              ← PLUGIN (CPTs, REST, CLI, admin UI)
└── applity-theme/        ← THEME (SPA shell + Vite-built React bundle)
```

---

## Prerequisites

- **Docker Desktop** running (wp-env spins up `wordpress`, `mysql`, `cli` containers).
- **Node 20+** (for wp-env and the theme's Vite build).
- Ports **7812, 7813, 7814, 7815** free on localhost.

---

## First-time setup

Run everything from the **repo root** — the top-level `package.json` proxies every command into `wp/` and `wp/applity-theme/`.

```bash
npm run install:all     # installs wp-env + theme deps
npm run build           # builds the SPA bundle into wp/applity-theme/assets/build/
npm run start           # boots WordPress (downloads core on first run; ~1 min)
```

WordPress is now live at **http://localhost:7812**.

| What                       | Where                          |
| -------------------------- | ------------------------------ |
| Site (SPA frontend)        | http://localhost:7812          |
| Admin                      | http://localhost:7812/wp-admin |
| REST namespace             | `/wp-json/applity/v1/*`        |
| Test site (PHPUnit)        | http://localhost:7813          |
| MySQL (dev) port           | 7814                           |
| MySQL (tests) port         | 7815                           |
| Default wp-admin login     | `admin` / `password`           |

---

## Seeding

### Quickstart (fresh install)

Run both commands once to populate users + all three courses:

```bash
npm run seed              # demo users + badges
npm run import-courses    # Python + JavaScript + PHP courses
```

Then visit **http://localhost:7812/curriculum** and log in as `student@applity.dev / student123`.

Both commands are idempotent — re-running is safe.

### Demo users + badges

```bash
npm run seed
```

Creates:

- **3 demo users**
  - `admin@applity.dev` / `admin123` — WordPress admin
  - `teacher@applity.dev` / `teacher123` — `applity_teacher` role
  - `student@applity.dev` / `student123` — `applity_student` role
- **5 badges** (First Steps, Getting Started, Bug Squasher, Code Warrior, Streak Master)

Idempotent — re-running is safe.

### Importing the Python / JavaScript / PHP courses

The plugin ships three pre-extracted course JSON files under `wp/applity/seeds/courses/` (12 modules × ~20 steps × 12 challenges per language). Import them all at once:

```bash
npm run import-courses
```

Or import a specific file (paths are relative to the container, not the repo):

```bash
npm run cli -- applity import-courses \
  /var/www/html/wp-content/plugins/applity/seeds/courses/js-zero-to-algorithms.json
```

Upsert semantics:

- Course is matched by top-level slug.
- Modules, lessons, steps, and challenges are matched by a compound slug (`<parent_slug>/<child_slug>`), so re-running replaces in place.
- Anything that exists in WP but is **not** in the JSON gets deleted (cascade-aware), so the JSON is authoritative.

### Re-generating the JSON (advanced)

The JSON files were extracted from the TypeScript seeders at `../lang-learn/server/prisma/seed{Kids,Js,Php}Course.ts` via:

```bash
cd ../lang-learn/server
npx tsx ../../lang-learn-wp/wp/scripts/export-courses.ts
```

The script stubs Prisma to record every write, then walks the recorded tree and writes one JSON file per course to `wp/applity/seeds/courses/`. Re-run only after editing the TS seeders.

### Authoring courses

Log into wp-admin → **Applity** in the sidebar. Course / Module / Lesson / Step / Challenge each have full meta-box editors for slug, parent, sort order, starter code, expected output, hint, code-check JSON, XP, test cases, etc.

Hierarchy:

```
Course
└── Module                     ← _applity_parent_id = course id
    ├── Lesson                 ← _applity_parent_id = module id
    │   └── Step               ← _applity_parent_id = lesson id
    └── Challenge              ← _applity_parent_id = module id
```

A course only shows up on `/curriculum` once **Published (visible in curriculum)** is checked in its meta box.

Permanently deleting a Course in wp-admin cascades to all child modules/lessons/steps/challenges **and** wipes their rows in the runtime tables (`step_progress`, `lesson_progress`, `challenge_submission`, `enrollment`, `grade`, `invitation`). Trashing does not cascade — only permanent delete.

---

## Dev loop — editing the SPA

The theme bundles a Vite build at `wp/applity-theme/assets/build/`. After any edit under `wp/applity-theme/src/`:

```bash
npm run build
```

Then hard-reload the browser. Live HMR isn't wired up because the bundle is served by PHP through the WP enqueue pipeline.

The theme reads `assets/build/.vite/manifest.json` to find hashed entry filenames, so no manual `<script>` updates are needed.

---

## Dev loop — editing the plugin

PHP changes under `wp/applity/` are picked up on the next request. No restart needed.

If you change the activator (custom tables, roles), deactivate + reactivate the plugin:

```bash
npm run cli -- plugin deactivate applity
npm run cli -- plugin activate applity
```

---

## Root scripts

Every command below runs from the **repo root**. They proxy into `wp/` (wp-env) or `wp/applity-theme/` (Vite) so you don't need to `cd`.

```bash
# lifecycle
npm run start                # boot wp-env (or reload after config change)
npm run stop                 # stop containers (data preserved)
npm run destroy              # nuke containers + volumes (data lost)
npm run clean                # reset DB without destroying images
npm run logs                 # tail container logs

# seeding
npm run seed                 # demo users + badges
npm run import-courses       # all bundled course JSON files

# WP-CLI inside the container (append your subcommand after `--`)
npm run cli -- plugin list
npm run cli -- option get permalink_structure
npm run cli -- user list
npm run cli -- post list --post_type=applity_course

# SPA build
npm run build                # production build
npm run dev                  # Vite dev server (not wired to wp-env; rarely used)
npm run lint                 # ESLint
```

If REST URLs return 404 from Apache (only on a fresh install), enable pretty permalinks once:

```bash
npm run cli -- rewrite structure '/%postname%/'
npm run cli -- rewrite flush
```

---

## REST API

All endpoints live under `/wp-json/applity/v1/`. Auth is WP cookie + `X-WP-Nonce`. The theme localizes `window.applityConfig.{restUrl, nonce, currentUser}` so the React app picks them up automatically.

Selected endpoints (full list in `wp/applity/includes/rest/register-routes.php`):

```
POST   /auth/signup            (public; always creates STUDENT)
POST   /auth/login
GET    /auth/me
POST   /auth/logout
POST   /auth/forgot-password   (public; sends reset email — response is identical regardless of whether the email exists)
POST   /auth/reset-password    (public; takes { login, key, password })

GET    /courses
GET    /courses/{id}
GET    /lessons/{id}
GET    /lessons/{id}/steps

POST   /progress/lesson
GET    /progress/course/{courseId}
POST   /progress/step/{stepId}/complete
POST   /progress/step/{stepId}/attempt-failed
GET    /progress/steps/{lessonId}
POST   /progress/challenge/{challengeId}/submit

GET    /grades/course/{courseId}

POST   /invitations            (teacher)
POST   /invitations/accept
GET    /invitations/students   (teacher)

GET    /config
POST   /execute                (rust only; runs rustc on the server)
```

---

## Tearing down

```bash
npm run stop                   # pause containers (data preserved)
npm run destroy                # full reset (containers + volumes)
```

