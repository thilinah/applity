# Applity — WordPress Port

A WordPress theme + plugin that runs the Applity learn-to-code app inside WordPress, powered by `@wordpress/env` (Docker). The React SPA from `../client` lives inside the theme; the Express backend from `../server` is reimplemented as a WP plugin (CPTs, custom tables, REST API).

```
wp/
├── .wp-env.json          ← wp-env config (ports, plugins, themes)
├── package.json          ← wp-env scripts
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

```bash
# 1. install wp-env in wp/
cd wp
npm install

# 2. install the theme's React/Vite deps and build the SPA bundle
cd applity-theme
npm install
npm run build
cd ..

# 3. boot WordPress (downloads core on first run; ~1 min)
npx wp-env start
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
cd /Users/thilinahasantha/TestProjects/lang-learn-wp/wp
npx wp-env run cli wp applity seed              # demo users + badges
npx wp-env run cli wp applity import-courses    # Python + JavaScript + PHP courses
```

Then visit **http://localhost:7812/curriculum** and log in as `student@applity.dev / student123`.

Both commands are idempotent — re-running is safe.

### Demo users + badges

```bash
cd wp
npx wp-env run cli wp applity seed
```

Creates:

- **3 demo users**
  - `admin@applity.dev` / `admin123` — WordPress admin
  - `teacher@applity.dev` / `teacher123` — `applity_teacher` role
  - `student@applity.dev` / `student123` — `applity_student` role
- **5 badges** (First Steps, Getting Started, Bug Squasher, Code Warrior, Streak Master)

Idempotent — re-running is safe.

### Importing the Python / JavaScript / PHP courses

The plugin ships three pre-extracted course JSON files under `applity/seeds/courses/` (12 modules × ~20 steps × 12 challenges per language). Import them all at once:

```bash
cd wp
npx wp-env run cli wp applity import-courses
```

Or import specific files:

```bash
npx wp-env run cli wp applity import-courses \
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

The theme bundles a Vite build at `applity-theme/assets/build/`. After any edit under `applity-theme/src/`:

```bash
cd wp/applity-theme
npm run build
```

Then hard-reload the browser. Live HMR isn't wired up because the bundle is served by PHP through the WP enqueue pipeline.

The theme reads `assets/build/.vite/manifest.json` to find hashed entry filenames, so no manual `<script>` updates are needed.

---

## Dev loop — editing the plugin

PHP changes under `applity/` are picked up on the next request. No restart needed.

If you change the activator (custom tables, roles), deactivate + reactivate the plugin:

```bash
npx wp-env run cli wp plugin deactivate applity
npx wp-env run cli wp plugin activate applity
```

---

## Useful wp-env commands

```bash
cd wp

# lifecycle
npx wp-env start                          # boot (or reload after config change)
npx wp-env stop                           # stop containers (data preserved)
npx wp-env destroy                        # nuke containers + volumes (data lost)
npx wp-env clean all                      # reset DB without destroying images
npx wp-env logs                           # tail container logs

# WP-CLI inside the container
npx wp-env run cli wp plugin list
npx wp-env run cli wp option get permalink_structure
npx wp-env run cli wp user list
npx wp-env run cli wp post list --post_type=applity_course
npx wp-env run cli wp applity seed

# shell into the wp-cli container
npx wp-env run cli bash
```

If REST URLs return 404 from Apache (only on a fresh install), enable pretty permalinks once:

```bash
npx wp-env run cli wp rewrite structure '/%postname%/'
npx wp-env run cli wp rewrite flush
```

---

## REST API

All endpoints live under `/wp-json/applity/v1/`. Auth is WP cookie + `X-WP-Nonce`. The theme localizes `window.applityConfig.{restUrl, nonce, currentUser}` so the React app picks them up automatically.

Selected endpoints (full list in `applity/includes/rest/register-routes.php`):

```
POST   /auth/signup            (public; always creates STUDENT)
POST   /auth/login
GET    /auth/me
POST   /auth/logout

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
cd wp
npx wp-env stop                # pause
npx wp-env destroy             # full reset (volumes too)
```

