# PyLearn - Python Learning Platform for Teens (Ages 13-17)

## Overview

A web application that teaches Python to teenagers through interactive lessons, in-browser code execution (via PyScript), challenges, and progress tracking. The app uses a gamified, step-by-step curriculum designed to keep teens engaged.

---

## Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| **Frontend** |                                     |
| Framework    | React 18 + TypeScript               |
| Styling      | Tailwind CSS                        |
| Code Editor  | CodeMirror 6 (Python syntax)        |
| Code Runner  | PyScript (Pyodide-based)            |
| Routing      | React Router v6                     |
| State        | Zustand (lightweight state management) |
| Build Tool   | Vite                                |
| Testing      | Vitest + React Testing Library      |
| **Backend**  |                                     |
| Runtime      | Node.js + Express.js + TypeScript   |
| ORM          | Prisma                              |
| Database     | MySQL 8                             |
| Containers   | Docker + Docker Compose             |
| Auth         | bcrypt + JWT (email/password), magic link ready |
| Validation   | Zod                                 |
| Testing      | Jest + Supertest                    |

---

## Core Features

### 1. Authentication & User Management
- Email + password signup/login (bcrypt hashed passwords)
- Two user roles: **Teacher** and **Student**
- Schema ready for magic link login (future)
- JWT-based session tokens
- Teachers can invite students via a shareable web link
- Admin can manage users, courses, and lessons via backend endpoints

### 2. Interactive Code Editor
- CodeMirror 6 editor with Python syntax highlighting, line numbers, and auto-indent
- "Run" button executes code via PyScript/Pyodide in a sandboxed iframe
- Output panel shows `stdout`, `stderr`, and return values
- "Reset" button restores the starter code for each exercise

### 3. Structured Curriculum (Lessons)
- Each lesson has: explanation, example code, and 1-3 exercises
- Lessons are grouped into modules (see curriculum below)
- Markdown-rendered lesson content with code snippets
- Courses and lessons managed via backend admin API

### 4. Challenges / Quizzes
- Coding challenges with automated test-case validation (run user code against expected outputs)
- Multiple-choice quizzes for concept reinforcement

### 5. Progress Tracking
- Progress saved to database per student per course (resume where you left off)
- Visual progress bar per module and overall
- Streak counter (days of activity)
- Teachers can view progress for each of their students

### 6. Grading System
- Each challenge/exercise has a max score
- Grades computed from challenge scores, quiz results, and lesson completion
- Per-module and overall course grades
- Teachers see a grade overview dashboard for their students

### 7. Gamification
- XP points for completing lessons and challenges
- Badges/achievements (e.g., "First Program", "Loop Master", "Bug Squasher")
- Difficulty ratings (Easy / Medium / Hard) on challenges

### 8. Dark/Light Theme
- Toggle between themes; default based on system preference

---

## Curriculum Structure

### Module 1: Getting Started
- L1: What is Python? Why learn it?
- L2: Your first program (`print("Hello!")`)
- L3: Comments and code readability

### Module 2: Variables & Data Types
- L4: Variables and assignment
- L5: Strings — text manipulation
- L6: Numbers — integers and floats
- L7: Booleans — True/False
- L8: Type conversion
- **Challenge:** Build a simple calculator

### Module 3: Input & Output
- L9: Getting user input (`input()`)
- L10: String formatting (f-strings)
- L11: Building a Mad Libs game
- **Challenge:** Interactive story generator

### Module 4: Conditionals
- L12: `if` statements
- L13: `elif` and `else`
- L14: Comparison and logical operators
- L15: Nested conditions
- **Challenge:** Number guessing game

### Module 5: Loops
- L16: `while` loops
- L17: `for` loops and `range()`
- L18: `break` and `continue`
- L19: Nested loops
- **Challenge:** Multiplication table generator

### Module 6: Lists & Tuples
- L20: Creating and accessing lists
- L21: List methods (append, remove, sort)
- L22: List slicing
- L23: Tuples
- L24: List comprehensions (intro)
- **Challenge:** To-do list app

### Module 7: Dictionaries & Sets
- L25: Creating dictionaries
- L26: Accessing and modifying data
- L27: Looping through dictionaries
- L28: Sets basics
- **Challenge:** Contact book

### Module 8: Functions
- L29: Defining functions
- L30: Parameters and return values
- L31: Default and keyword arguments
- L32: Scope (local vs global)
- **Challenge:** Build a mini quiz game with functions

### Module 9: String Methods & File Basics
- L33: Useful string methods
- L34: Splitting and joining
- L35: Working with text data
- **Challenge:** Word frequency counter

### Module 10: Error Handling
- L36: Common errors and reading tracebacks
- L37: `try` / `except`
- L38: Raising exceptions
- **Challenge:** Input validator

### Module 11: Mini Projects
- P1: Rock, Paper, Scissors game
- P2: Simple password generator
- P3: Hangman game
- P4: Basic quiz app

---

## Project Structure

```
lang-learn/
├── client/                           # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── api/
│   │   │   ├── client.ts                 # Axios/fetch wrapper with JWT
│   │   │   ├── auth.ts                   # Login, signup, magic link
│   │   │   ├── courses.ts                # Course & lesson CRUD
│   │   │   ├── progress.ts               # Progress & grades
│   │   │   └── invitations.ts            # Teacher invite links
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   ├── Auth/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── Editor/
│   │   │   │   ├── CodeEditor.tsx
│   │   │   │   ├── OutputPanel.tsx
│   │   │   │   └── PyScriptRunner.tsx
│   │   │   ├── Lesson/
│   │   │   │   ├── LessonContent.tsx
│   │   │   │   ├── LessonNav.tsx
│   │   │   │   └── ExerciseBlock.tsx
│   │   │   ├── Challenge/
│   │   │   │   ├── ChallengeCard.tsx
│   │   │   │   ├── ChallengeRunner.tsx
│   │   │   │   └── ChallengeList.tsx
│   │   │   ├── Progress/
│   │   │   │   ├── ProgressBar.tsx
│   │   │   │   ├── BadgeDisplay.tsx
│   │   │   │   └── XPCounter.tsx
│   │   │   ├── Teacher/
│   │   │   │   ├── StudentList.tsx
│   │   │   │   ├── StudentProgress.tsx
│   │   │   │   ├── GradeDashboard.tsx
│   │   │   │   └── InviteStudents.tsx
│   │   │   └── common/
│   │   │       ├── Button.tsx
│   │   │       ├── Card.tsx
│   │   │       ├── Modal.tsx
│   │   │       └── ThemeToggle.tsx
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── SignupPage.tsx
│   │   │   ├── CurriculumPage.tsx
│   │   │   ├── LessonPage.tsx
│   │   │   ├── ChallengePage.tsx
│   │   │   ├── PlaygroundPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── TeacherDashboardPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   ├── store/
│   │   │   ├── authStore.ts
│   │   │   ├── progressStore.ts
│   │   │   └── settingsStore.ts
│   │   ├── hooks/
│   │   │   ├── usePyScript.ts
│   │   │   ├── useAuth.ts
│   │   │   ├── useProgress.ts
│   │   │   └── useLesson.ts
│   │   ├── utils/
│   │   │   ├── testRunner.ts
│   │   │   ├── xpCalculator.ts
│   │   │   └── markdownLoader.ts
│   │   └── styles/
│   │       └── globals.css
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── vite.config.ts
│
├── server/                           # Node.js backend
│   ├── src/
│   │   ├── index.ts                      # Express app entry point
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   └── env.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts                   # JWT verification
│   │   │   ├── roleGuard.ts             # Teacher/Student/Admin guards
│   │   │   └── validate.ts              # Zod request validation
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── user.routes.ts
│   │   │   ├── course.routes.ts
│   │   │   ├── lesson.routes.ts
│   │   │   ├── progress.routes.ts
│   │   │   ├── grade.routes.ts
│   │   │   ├── invitation.routes.ts
│   │   │   └── admin.routes.ts
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── user.controller.ts
│   │   │   ├── course.controller.ts
│   │   │   ├── lesson.controller.ts
│   │   │   ├── progress.controller.ts
│   │   │   ├── grade.controller.ts
│   │   │   └── invitation.controller.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── user.service.ts
│   │   │   ├── course.service.ts
│   │   │   ├── lesson.service.ts
│   │   │   ├── progress.service.ts
│   │   │   ├── grade.service.ts
│   │   │   └── invitation.service.ts
│   │   └── utils/
│   │       ├── jwt.ts
│   │       └── errors.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts                       # Seed courses & lessons
│   ├── package.json
│   └── tsconfig.json
│
├── Dockerfile                        # Single container: Node serves API + React static build
├── docker-compose.yml                # App (port 6302) + MySQL (port 6303)
├── .dockerignore
├── .env.example
├── PLAN.md
└── README.md
```

---

## Docker Setup

Both frontend and backend run in a **single container**. The Node.js/Express server serves the React production build as static files and handles API routes. MySQL runs in a separate container via Docker Compose.

### Port Mapping

| Service    | Internal Port | External Port |
|------------|---------------|---------------|
| Web App    | 6302          | **6302**      |
| MySQL      | 3306          | **6303**      |

### docker-compose.yml

```yaml
version: "3.8"

services:
  mysql:
    image: mysql:8
    container_name: pylearn-mysql
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD:-rootpassword}
      MYSQL_DATABASE: ${MYSQL_DATABASE:-pylearn}
      MYSQL_USER: ${MYSQL_USER:-pylearn}
      MYSQL_PASSWORD: ${MYSQL_PASSWORD:-pylearn_secret}
    ports:
      - "6303:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 10s
      timeout: 5s
      retries: 5

  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: pylearn-app
    restart: unless-stopped
    ports:
      - "6302:6302"
    environment:
      NODE_ENV: production
      PORT: 6302
      DATABASE_URL: mysql://${MYSQL_USER:-pylearn}:${MYSQL_PASSWORD:-pylearn_secret}@mysql:3306/${MYSQL_DATABASE:-pylearn}
      JWT_SECRET: ${JWT_SECRET:-change-me-in-production}
    depends_on:
      mysql:
        condition: service_healthy

volumes:
  mysql_data:
```

### Dockerfile

```dockerfile
# ---- Stage 1: Build frontend ----
FROM node:20-alpine AS frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# ---- Stage 2: Build backend ----
FROM node:20-alpine AS backend-build
WORKDIR /app/server
COPY server/package*.json ./
RUN npm ci
COPY server/ ./
RUN npx prisma generate
RUN npm run build

# ---- Stage 3: Production image ----
FROM node:20-alpine
WORKDIR /app

# Copy backend build + node_modules + prisma
COPY --from=backend-build /app/server/dist ./dist
COPY --from=backend-build /app/server/node_modules ./node_modules
COPY --from=backend-build /app/server/prisma ./prisma
COPY --from=backend-build /app/server/package.json ./

# Copy frontend build into a folder the Express server will serve
COPY --from=frontend-build /app/client/dist ./public

EXPOSE 6302

# Run migrations then start the server
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
```

### How it works

1. **Multi-stage build** keeps the final image small (~150MB)
2. Stage 1 builds the React app into static files
3. Stage 2 compiles TypeScript backend and generates Prisma client
4. Stage 3 copies both outputs — Express serves `/public` for the frontend and `/api/*` for the backend
5. On container startup, Prisma runs pending migrations before the server starts

### Running locally

```bash
# Start everything
docker compose up --build

# Access the app
open http://localhost:6302

# Connect to MySQL directly
mysql -h 127.0.0.1 -P 6303 -u pylearn -ppylearn_secret pylearn
```

---

## Database Schema

### ER Overview

```
User ──< Enrollment >── Course ──< Module ──< Lesson
 │                                    │          │
 │                               Challenge      │
 │                                    │          │
 └──< LessonProgress >───────────────┘──────────┘
 └──< ChallengeSubmission >──────────┘
 └──< Grade >────────────────────────┘
 └──< Invitation (teacher) ─────────┘
 └──< Badge >────────────────────────┘
```

### Tables (Prisma Schema)

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ─── USERS ───────────────────────────────────────────

model User {
  id             String    @id @default(uuid())
  email          String    @unique
  passwordHash   String
  name           String
  role           Role      @default(STUDENT)
  avatarUrl      String?
  magicLinkToken String?               // reserved for future magic link auth
  magicLinkExpiry DateTime?
  xp             Int       @default(0)
  streakDays     Int       @default(0)
  lastActiveDate DateTime?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt

  enrollments          Enrollment[]
  lessonProgress       LessonProgress[]
  challengeSubmissions ChallengeSubmission[]
  grades               Grade[]
  badges               UserBadge[]
  sentInvitations      Invitation[]         @relation("SentInvitations")
}

enum Role {
  STUDENT
  TEACHER
  ADMIN
}

// ─── COURSES & CONTENT ───────────────────────────────

model Course {
  id          String   @id @default(uuid())
  title       String
  slug        String   @unique
  description String
  coverImage  String?
  isPublished Boolean  @default(false)
  sortOrder   Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  modules     Module[]
  enrollments Enrollment[]
  grades      Grade[]
}

model Module {
  id        String   @id @default(uuid())
  courseId   String
  title     String
  slug      String
  sortOrder Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  course     Course      @relation(fields: [courseId], references: [id], onDelete: Cascade)
  lessons    Lesson[]
  challenges Challenge[]

  @@unique([courseId, slug])
}

model Lesson {
  id          String   @id @default(uuid())
  moduleId    String
  title       String
  slug        String
  content     String   @db.Text        // Markdown content
  starterCode String?  @db.Text        // Pre-filled code for exercises
  sortOrder   Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  module   Module           @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  progress LessonProgress[]

  @@unique([moduleId, slug])
}

model Challenge {
  id          String     @id @default(uuid())
  moduleId    String
  title       String
  description String     @db.Text
  difficulty  Difficulty @default(EASY)
  starterCode String     @db.Text
  testCases   Json                      // [{ input, expectedOutput }]
  maxScore    Int        @default(100)
  sortOrder   Int        @default(0)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  module      Module                @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  submissions ChallengeSubmission[]
}

enum Difficulty {
  EASY
  MEDIUM
  HARD
}

// ─── ENROLLMENT ──────────────────────────────────────

model Enrollment {
  id         String   @id @default(uuid())
  userId     String
  courseId    String
  enrolledAt DateTime @default(now())

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  course Course @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@unique([userId, courseId])
}

// ─── PROGRESS TRACKING ──────────────────────────────

model LessonProgress {
  id          String             @id @default(uuid())
  userId      String
  lessonId    String
  status      LessonStatus       @default(NOT_STARTED)
  completedAt DateTime?
  createdAt   DateTime           @default(now())
  updatedAt   DateTime           @updatedAt

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  lesson Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)

  @@unique([userId, lessonId])
}

enum LessonStatus {
  NOT_STARTED
  IN_PROGRESS
  COMPLETED
}

model ChallengeSubmission {
  id          String   @id @default(uuid())
  userId      String
  challengeId String
  code        String   @db.Text        // Submitted code
  score       Int                      // 0 to challenge.maxScore
  passed      Boolean                  // All test cases passed?
  results     Json                     // Per-test-case results
  submittedAt DateTime @default(now())

  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  challenge Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
}

// ─── GRADING ─────────────────────────────────────────

model Grade {
  id         String   @id @default(uuid())
  userId     String
  courseId    String
  moduleSlug String?                   // null = overall course grade
  score      Float                     // 0.0 to 100.0
  updatedAt  DateTime @updatedAt

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  course Course @relation(fields: [courseId], references: [id], onDelete: Cascade)

  @@unique([userId, courseId, moduleSlug])
}

// ─── INVITATIONS ─────────────────────────────────────

model Invitation {
  id        String    @id @default(uuid())
  teacherId String
  courseId   String
  token     String    @unique @default(uuid())  // Shareable link token
  expiresAt DateTime?
  maxUses   Int?
  useCount  Int       @default(0)
  createdAt DateTime  @default(now())

  teacher User @relation("SentInvitations", fields: [teacherId], references: [id], onDelete: Cascade)
}

// ─── BADGES / ACHIEVEMENTS ──────────────────────────

model Badge {
  id          String @id @default(uuid())
  name        String @unique
  description String
  icon        String                    // Icon name or URL
  criteria    Json                      // { type: "lessons_completed", count: 10 }

  users UserBadge[]
}

model UserBadge {
  id       String   @id @default(uuid())
  userId   String
  badgeId  String
  earnedAt DateTime @default(now())

  user  User  @relation(fields: [userId], references: [id], onDelete: Cascade)
  badge Badge @relation(fields: [badgeId], references: [id], onDelete: Cascade)

  @@unique([userId, badgeId])
}
```

### Key Design Decisions

1. **Courses > Modules > Lessons** hierarchy allows multiple courses in the future (e.g., "Python Basics", "Python for Games").
2. **ChallengeSubmission** stores every attempt (not just the latest) so students can see their history and teachers can track improvement.
3. **Grade** is a computed/cached record updated whenever submissions change. `moduleSlug = null` represents the overall course grade.
4. **Invitation** uses a token-based link system. Teachers create a link, students visit it to auto-enroll in the course.
5. **magicLinkToken/Expiry** fields on User are reserved for future magic link login — no code needed yet, but the schema is ready.

---

### Backend API Endpoints

| Method | Endpoint                              | Auth         | Description                              |
|--------|---------------------------------------|--------------|------------------------------------------|
| POST   | `/api/auth/signup`                    | Public       | Register new user (student/teacher)      |
| POST   | `/api/auth/login`                     | Public       | Email + password login, returns JWT      |
| GET    | `/api/auth/me`                        | Authenticated| Get current user profile                 |
| GET    | `/api/users`                          | Admin        | List all users                           |
| PATCH  | `/api/users/:id`                      | Admin        | Update user role/details                 |
| DELETE | `/api/users/:id`                      | Admin        | Delete user                              |
| GET    | `/api/courses`                        | Authenticated| List available courses                   |
| POST   | `/api/courses`                        | Admin        | Create a course                          |
| PUT    | `/api/courses/:id`                    | Admin        | Update a course                          |
| DELETE | `/api/courses/:id`                    | Admin        | Delete a course                          |
| GET    | `/api/courses/:id/modules`            | Authenticated| List modules for a course                |
| POST   | `/api/courses/:id/modules`            | Admin        | Create a module                          |
| GET    | `/api/modules/:id/lessons`            | Authenticated| List lessons for a module                |
| POST   | `/api/modules/:id/lessons`            | Admin        | Create a lesson                          |
| PUT    | `/api/lessons/:id`                    | Admin        | Update a lesson                          |
| DELETE | `/api/lessons/:id`                    | Admin        | Delete a lesson                          |
| POST   | `/api/enrollments`                    | Authenticated| Enroll in a course                       |
| POST   | `/api/progress/lesson`                | Student      | Mark lesson started/completed            |
| GET    | `/api/progress/course/:courseId`      | Student      | Get own progress for a course            |
| POST   | `/api/challenges/:id/submit`          | Student      | Submit challenge code                    |
| GET    | `/api/grades/course/:courseId`        | Student      | Get own grades                           |
| GET    | `/api/teacher/students`               | Teacher      | List enrolled students                   |
| GET    | `/api/teacher/students/:id/progress`  | Teacher      | View a student's progress                |
| GET    | `/api/teacher/students/:id/grades`    | Teacher      | View a student's grades                  |
| POST   | `/api/invitations`                    | Teacher      | Create an invite link                    |
| GET    | `/api/invitations/accept/:token`      | Authenticated| Accept invite and enroll                 |

---

## PyScript Integration Strategy

### How it works
1. Load Pyodide (the WebAssembly Python runtime) once on app startup
2. When user clicks "Run", send their code to a **sandboxed Web Worker** running Pyodide
3. Capture `stdout` and `stderr` via Pyodide's `runPythonAsync()` and display in the output panel
4. For challenges: run user code, then run test assertions against the output/return values

### Key considerations
- **Cold start:** Pyodide takes ~3-5s to load. Show a loading indicator and cache the runtime.
- **Sandboxing:** Run code in a Web Worker to prevent UI freezes and limit execution time (timeout after 10s).
- **`input()` handling:** Intercept Python's `input()` to show a browser prompt or inline input field.
- **Limitations:** No file I/O, no networking from Python. Lessons should note this where relevant.

---

## Implementation Phases

### Phase 1: Backend Foundation (Week 1-2)
- [ ] Initialize Node.js + Express + TypeScript project
- [ ] Set up Prisma with MySQL, define schema, run migrations
- [ ] Implement auth (signup, login, JWT middleware, role guards)
- [ ] Build CRUD endpoints for users, courses, modules, lessons
- [ ] Seed database with initial course data
- [ ] Set up Zod validation and error handling

### Phase 2: Frontend Foundation (Week 2-3)
- [ ] Initialize Vite + React + TypeScript project
- [ ] Set up Tailwind CSS and base layout (Navbar, Sidebar, Footer)
- [ ] Build login/signup pages, JWT auth flow, protected routes
- [ ] Integrate CodeMirror 6 with Python mode
- [ ] Integrate Pyodide Web Worker for code execution
- [ ] Build OutputPanel with stdout/stderr display
- [ ] Create Playground page (free-form code sandbox)
- [ ] Dark/light theme toggle

### Phase 3: Curriculum Engine (Week 4-5)
- [ ] Build API integration layer (courses, modules, lessons)
- [ ] Build Markdown lesson renderer
- [ ] Create LessonPage with embedded exercises
- [ ] Write content for Modules 1-3 (Lessons 1-11)
- [ ] Implement lesson navigation (prev/next)
- [ ] Build CurriculumPage (module/lesson list view)
- [ ] Build admin endpoints for managing courses/lessons

### Phase 4: Challenges, Progress & Grading (Week 6-8)
- [ ] Build challenge submission endpoint with test-case validation
- [ ] Build ChallengePage UI with instant feedback
- [ ] Create challenges for Modules 2-5
- [ ] Implement progress tracking API (lesson started/completed)
- [ ] Build progress UI (per-module and overall)
- [ ] Implement grading system (score aggregation per module and course)
- [ ] XP system, streak tracking, badge/achievement system
- [ ] ProfilePage with stats dashboard

### Phase 5: Teacher Features & Invitations (Week 9-10)
- [ ] Teacher dashboard: list enrolled students
- [ ] Per-student progress and grade views
- [ ] Invitation link creation and acceptance flow
- [ ] Grade overview dashboard for teachers

### Phase 6: Content Completion (Week 11-13)
- [ ] Write content for Modules 4-11
- [ ] Create all remaining challenges
- [ ] Build mini-project guided walkthroughs (Module 11)
- [ ] Add multiple-choice quizzes between modules

### Phase 7: Polish & Launch (Week 14)
- [ ] Responsive design pass (mobile-friendly)
- [ ] Accessibility audit (keyboard nav, screen reader, contrast)
- [ ] Performance optimization (lazy loading, code splitting)
- [ ] Cross-browser testing
- [ ] Write Dockerfile and docker-compose.yml
- [ ] Test full Docker build and deployment
- [ ] Deploy (single Docker host, VPS, or cloud container service)

---

## Pages & Routes

| Route                          | Page                   | Auth       | Description                        |
|--------------------------------|------------------------|------------|------------------------------------|
| `/`                            | HomePage               | Public     | Hero, feature highlights, CTA      |
| `/login`                       | LoginPage              | Public     | Email + password login             |
| `/signup`                      | SignupPage             | Public     | Register as student or teacher     |
| `/invite/:token`               | InviteAcceptPage       | Auth       | Accept teacher invite, auto-enroll |
| `/curriculum`                  | CurriculumPage         | Auth       | All courses, modules, lessons      |
| `/lesson/:moduleId/:lessonId` | LessonPage             | Student    | Lesson content + exercises         |
| `/challenges`                  | ChallengePage          | Student    | Challenge list and runner          |
| `/playground`                  | PlaygroundPage         | Auth       | Free-form Python sandbox           |
| `/profile`                     | ProfilePage            | Auth       | Progress, XP, badges, grades      |
| `/teacher`                     | TeacherDashboardPage   | Teacher    | Students, progress, grades         |
| `/teacher/student/:id`        | StudentDetailPage      | Teacher    | Individual student progress        |

---

## Design Principles

1. **Teen-friendly:** Modern, clean UI with vibrant accent colors. Not childish, not corporate.
2. **Learn by doing:** Every lesson has runnable code. Minimal walls of text.
3. **Instant feedback:** Code runs in < 1s (after Pyodide loads). Test results appear immediately.
4. **Progressive difficulty:** Gentle ramp from `print()` to building small games.
5. **Low friction:** Simple email signup, no email verification required to start learning.

---

## Future Enhancements (v2+)

- Magic link login (schema already supports it)
- Multiplayer coding challenges
- AI-powered hints (Claude API integration)
- More languages (JavaScript, Scratch-to-Python bridge)
- Mobile app (React Native or PWA)
- Email notifications for teachers (student milestones, grades)
- Leaderboards across classrooms
