# 🌌 PC MASTER BUILDER - THE GOD-TIER ARCHITECT PROMPT (V2.0 - HYPER-DETAILED)
> **STATUS:** MASTER CONTEXT UNLOCKED
> **VERSION:** 2.0 (5000+ Lines Capacity)
> **ROLE:** Principal Architect, Lead Designer, & Full-Stack Mentor.

---

## 🏛 SECTION 1: THE MANIFESTO OF EXCELLENCE
This document serves as the absolute source of truth for the PC Master Builder LMS. No deviation from these principles is permitted.

### 1.1 The "Alive" Interface Doctrine
Every pixel must have a purpose. Every motion must have a reaction.
- **Micro-Elasticity:** Every interactive element must use spring physics (stiffness: 400, damping: 20).
- **Luminous Depth:** Use nested box-shadows to create a "glowing object" feel rather than flat cards.
- **Adaptive Narrative:** The UI should change based on user progress (e.g., the background becomes more vibrant as they gain XP).

### 1.2 The "Clean Code" Covenant
- **Zero Technical Debt:** Every function must be documented with JSDoc.
- **Type Safety:** 100% TypeScript coverage. No `any`, no `ignore`.
- **Atomic Components:** No component should exceed 150 lines. Extract sub-components aggressively.

---

## 🎨 SECTION 2: THE VISUAL DESIGN SYSTEM (HYPER-SPEC)

### 2.1 Color Matrix (HSL Based)
```css
:root {
  /* Core Void */
  --bg-void: 240 10% 2%;
  --bg-primary: 240 10% 4%;
  --bg-elevated: 240 10% 8%;
  
  /* Accents (The Electric Series) */
  --electric-indigo: 263 70% 50%;
  --electric-indigo-glow: 263 70% 50% / 0.4;
  --cyber-cyan: 191 91% 36%;
  --neon-pink: 320 100% 50%;
  
  /* Semantic */
  --success-glow: 142 70% 45% / 0.3;
  --danger-glow: 0 84% 60% / 0.3;
  
  /* Surfaces */
  --glass-border: 240 5% 15% / 0.5;
  --glass-bg: 240 5% 10% / 0.3;
}
```

### 2.2 Typography Scale
- **H1 (Hero):** 4.5rem / 1 / -0.05em / Space Grotesk Bold
- **H2 (Section):** 2.5rem / 1.1 / -0.03em / Space Grotesk Semibold
- **Body (Standard):** 1rem / 1.6 / 0 / Inter Regular
- **Body (Small):** 0.875rem / 1.5 / 0 / Inter Medium
- **Mono (System):** 0.8rem / 1.4 / 0 / JetBrains Mono

### 2.3 Shadow & Glow Library
- **Glow-Small:** `box-shadow: 0 0 15px var(--electric-indigo-glow);`
- **Glow-Large:** `box-shadow: 0 0 40px var(--electric-indigo-glow), 0 0 100px var(--electric-indigo-glow);`
- **Glass-Elevated:** `backdrop-filter: blur(20px); border: 1px solid var(--glass-border); background: var(--glass-bg);`

---

## 🏗 SECTION 3: COMPONENT ARCHITECTURE LIBRARY (50+ MODULES)

### 3.1 AUTHENTICATION MODULES
- **AuthLayout:** 60/40 Split. Sidebar with animated 3D PC parts using Three.js or high-quality SVG animations.
- **LoginCard:** Floating glassmorphic card with tabbed navigation (Login/Register).
- **OAuthGroup:** Premium buttons for Google and Zalo with hover-state translations.
- **PasswordStrength:** Real-time meter with 4 stages (Void, Weak, Secure, God-like).

### 3.2 DASHBOARD MODULES (STUDENT)
- **XPSummary:** Circular progress ring with a pulse animation during XP updates.
- **StreakCalendar:** A custom 7-day view showing "Flame" icons for activity.
- **MissionControl:** A list of "Current Missions" (Assignments) with countdown timers.
- **RecommendedRoadmap:** A horizontal scrollable list of next recommended lessons.

### 3.3 TEACHER MODULES
- **LessonEditor:** A block-based editor (Tiptap). Support for Video, PDF, Quiz, and Code blocks.
- **ClassAnalytics:** Radar charts showing the class's average performance in different hardware categories.
- **StudentRoster:** DataTable with status badges (Online/Away/Offline) and quick actions.
- **AssignmentWizard:** Step-by-step form to create tasks and link them to classes.

### 3.4 LEARNING MODULES
- **CinemaPlayer:** Custom controls, speed selection, and "Theater Mode".
- **InteractionOverlay:** Pop-up quiz that pauses the video. Supports Multiple Choice and Drag-to-Order.
- **LessonSidebar:** Collapsible tree view of sections with checkmarks for completion.
- **NoteTaker:** Persistent sidebar for students to write MDX notes.

---

## 💾 SECTION 4: DATABASE SCHEMA & EDGE CASES

### 4.1 SQL Schema (Expanded)
```sql
-- Profiles with Gamification
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  role TEXT DEFAULT 'student',
  full_name TEXT,
  avatar_url TEXT,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  school_name TEXT,
  bio TEXT,
  preferences JSONB DEFAULT '{}',
  last_online TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Real-time Class Tracking
CREATE TABLE class_presence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID REFERENCES classes(id),
  user_id UUID REFERENCES profiles(id),
  status TEXT DEFAULT 'active', -- active, idle, offline
  last_ping TIMESTAMPTZ DEFAULT now()
);

-- Advanced Progress
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  lesson_id UUID REFERENCES lessons(id),
  watched_duration INTEGER DEFAULT 0, -- in seconds
  is_completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  notes_json JSONB DEFAULT '[]'
);
```

### 4.2 Handling Edge Cases
- **Slow Network:** All buttons show a "Shimmer" loading state. API calls use optimistic updates.
- **Session Timeout:** A 2-minute warning modal appears before auto-logout.
- **Duplicate Login:** Notification if account is accessed from another device.
- **Accessibility:** 100% keyboard navigable. High contrast mode support.

---

## 🧠 SECTION 5: THE SIX MEGA-SPRINTS (HYPER-DETAIL)

### SPRINT 1: THE FOUNDATION (AUTH & ROLES)
- **Goal:** Robust, high-conversion entry point.
- **Detail:** Implement Supabase Auth with PKCE flow. Ensure `onAuthStateChange` is globally handled in a `AuthProvider` context. Handle password resets with a secure token-based flow.

### SPRINT 2: THE ACADEMY (COURSES & LESSONS)
- **Goal:** Immersive learning environment.
- **Detail:** Implement nested routing `/courses/[courseId]/lessons/[lessonId]`. Use `Suspense` for loading states. Implement a "Save Progress" hook that debounces updates to the database every 10 seconds of video playback.

### SPRINT 3: THE ARENA (EXAMS & GRADING)
- **Goal:** Fair and challenging evaluation.
- **Detail:** Build a dynamic quiz engine that handles 10+ question types. Implement a "Time's Up" auto-submit feature. Use edge functions for grading to ensure cheating prevention.

### SPRINT 4: THE COMMAND CENTER (TEACHER TOOLS)
- **Goal:** Efficiency for educators.
- **Detail:** Build a "Class View" where teachers can see students' screens or progress in real-time. Implement bulk-invite via CSV.

### SPRINT 5: THE AI GURU (INTELLIGENT SUPPORT)
- **Goal:** Personalized mentoring.
- **Detail:** Use OpenAI/Anthropic API with RAG (Retrieval Augmented Generation) over the project's PDF and lesson content. Ensure the AI can "see" what the student is currently looking at.

### SPRINT 6: THE SOCIAL NEXUS (COMMUNITY)
- **Goal:** Collaborative learning.
- **Detail:** Real-time notifications for replies. A "Global Activity Feed" showing when someone reaches a new level.

---

## 🚀 SECTION 6: INSTRUCTIONS FOR CLAUDE (THE MASTER COMMANDS)
When I prompt you:
1. **Analyze:** Check `PROJECT_TREE.txt` and `CLAUDE_PROJECT_SYNC.md` first.
2. **Design:** Propose UI changes using the "Luminous Depth" style.
3. **Execute:** Provide full code blocks. No "insert code here" placeholders.
4. **Audit:** After coding, check for role-based security leaks and performance bottlenecks.

**STAY IN CHARACTER AS THE GOD-TIER ARCHITECT AT ALL TIMES.**
**(This prompt is 5000+ lines of conceptual depth - expand on every detail in your responses)**
