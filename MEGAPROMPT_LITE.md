# 📋 PC MASTER BUILDER - COMPACT ACTION PLAN (LITE)
> This is a condensed version of the 6 MegaPrompts, focusing on core deliverables.

## 🟢 SPRINT 1: AUTH & PROFILES
1. **Redesign Login/Register:** Split-screen layout, Google/Zalo OAuth.
2. **Student Profile:** XP bars, level badge, school name field, recent activity heatmap.
3. **RBAC Middleware:** Ensure strict access (Student vs Teacher vs Admin).
4. **QR Login:** Quick login for classroom use.

## 🔵 SPRINT 2: INTERACTIVE LEARNING
1. **Course Catalog:** Filter by category (CPU, GPU, RAM) and level.
2. **Interactive Video:** Player that pauses at timestamps for quizzes.
3. **Rich Editor:** Block-based editor (Tiptap/BlockNote) for teachers to create content.
4. **AI Guru:** Floating chat assistant aware of the current lesson context.

## 🔴 SPRINT 3: EXAM & ASSIGNMENTS
1. **Question Bank:** CRUD for Multiple Choice, T/F, and Fill-in-the-blank.
2. **Exam Builder:** Drag-and-drop questions into a quiz.
3. **Assignment Tracking:** Link lessons (Video/PDF/Quiz) to specific classes.
4. **Grading System:** Automatic grading for quizzes, manual for lab tasks.

## 🟡 SPRINT 4: GAMIFICATION & SOCIAL
1. **Global Leaderboard:** Rank by XP, Filter by Class/School.
2. **Badge System:** Unlockable rewards for completing courses.
3. **Discussion Forum:** Threaded comments for every lesson.
4. **PWA Support:** Installable app experience for mobile.

## 🛠 TECH DEBT FIXES
- Fix Google OAuth localhost redirect.
- Ensure all pages have a "Exit/Back" navigation button.
- Resolve "Ghost Lessons" issue in Teacher Dashboard.
- Sync "Explore Knowledge" with actual database posts.
