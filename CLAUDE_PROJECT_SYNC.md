# 🚀 PC MASTER BUILDER LMS - CLAUDE SYNC GUIDE
> **Project Summary for Claude AI**
> This document provides the essential context, architecture, and current status of the project to help you assist the developer efficiently.

## 🛠 Tech Stack
- **Framework:** Next.js 14/15 (App Router, TypeScript)
- **Styling:** Tailwind CSS, Shadcn UI
- **Backend/Auth:** Supabase (PostgreSQL, Auth, Storage)
- **Key Libraries:** Framer Motion (Animations), Lucide React (Icons), Recharts (Analytics)

---

## 📂 Project Architecture (Essential Files)
- `middleware.ts`: Role-based routing (Student, Teacher, Admin).
- `lib/supabase-ssr-middleware.ts`: Auth session handling.
- `lib/auth-actions.ts`: Login/Register logic (Google OAuth, Credentials).
- `lib/lesson-actions.ts`: CRUD for lessons and sections.
- `database/megaprompt_fix.sql`: Main database schema (Lessons, Sections, Assignments, Courses).

### Route Structure
- `/(auth)`: login, register, forgot-password, qr.
- `/(dashboard)/teacher`: Lessons, Assignments, Exams, Classes, Reports.
- `/(dashboard)/student`: My Learning, Exams, Leaderboard, Roadmap.
- `/builder`: The core PC Building Simulator.

---

## 💾 Core Database Schema (Summarized)
```sql
-- Profiles (school_name added)
public.profiles (id, full_name, role, school_name, xp, level)

-- Lessons & Sections
public.lessons (id, teacher_id, course_id, title, description, thumbnail_url, is_published)
public.lesson_sections (id, lesson_id, title, content_type, content_url, content_body, order_index)

-- Assignments
public.assignments (id, teacher_id, class_id, lesson_id, title, due_date)

-- Classes
public.classes (id, teacher_id, name, description, code)
```

---

## 🐞 Current Bugs & Critical Tasks (Priority)
1. **Teacher Dashboard:**
   - [ ] `teacher/lessons`: "Create New" button is not functional.
   - [ ] `teacher/lessons`: Displays 2 ghost lessons even when database is empty.
   - [ ] `teacher/assignments`: "Settings" button next to assignment is broken.
   - [ ] "Learning Trends" widget is not yet connected to real-time teacher data.

2. **Authentication:**
   - [ ] Google OAuth redirects to localhost connection refused (Environment variable issue).
   - [ ] Student Registration needs to include `school_name` field.

3. **User Experience:**
   - [ ] Navigation: Many pages lack a "Back/Exit" button, causing users to get stuck.
   - [ ] Student Menu: "Quiz" section is missing from the sidebar/menu.
   - [ ] "Explore Knowledge" (Khám phá Kiến thức) needs to dynamically show teacher's posts.

4. **Features:**
   - [ ] Assignments should allow attaching Video, PDF, or Quiz types via `lesson_sections`.

---

## 📜 MegaPrompts Vision (The Goal)
The project aims to reach the level of **LMS360 (Bách Khoa)** with:
- **Interactive Video:** Pop-up quizzes at specific timestamps.
- **Advanced Gamification:** XP, Streaks, Badges, and Global Leaderboards.
- **AI Guru:** Context-aware assistant for students.
- **PC Builder Lab:** Integrated simulation tasks for assignments.

---

## 💡 Instructions for Claude
When suggesting code:
- **Language:** English for code/comments, Vietnamese for explanation.
- **Style:** Clean, modular, production-grade.
- **Rules:** Never break existing Role-Based Access Control (RBAC). Always use Supabase SSR clients.
