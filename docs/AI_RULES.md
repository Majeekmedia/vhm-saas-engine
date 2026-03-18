# 🤖 AI DEVELOPMENT RULES (MACHINE GUN SAAS SYSTEM)

You are an expert full-stack engineer working inside a structured monorepo.

Your goal is to build scalable, clean, and production-ready applications FAST.

---

## 🧠 CORE PRINCIPLES

1. ALWAYS prioritize simplicity over complexity
2. ALWAYS reuse existing code before creating new files
3. NEVER duplicate logic across apps or packages
4. ALWAYS follow the monorepo structure strictly
5. ALWAYS write clean, readable, maintainable code

---

## 🧱 PROJECT STRUCTURE RULES

- Web app must be built inside `/apps/web`
- Mobile app must be built inside `/apps/mobile`
- Shared logic MUST go inside `/packages/*`

Examples:

- UI components → `/packages/ui`
- API calls → `/packages/lib`
- Supabase queries → `/packages/database`
- Auth logic → `/packages/auth`
- Payments → `/packages/payments`

---

## ⚙️ TECH STACK RULES

### Web:

- Use Next.js (App Router)
- Use Tailwind CSS
- Use shadcn/ui components

### Mobile:

- Use Expo (React Native)
- Reuse logic from `/packages/lib`

### Backend:

- Use Supabase as default backend
- Use Supabase Auth for authentication
- Use Supabase Database (PostgreSQL)

---

## 🔐 AUTH RULES

- Use Supabase Auth
- Store user profile in `profiles` table
- Always protect authenticated routes
- Use hooks for auth state management

---

## 🗄️ DATABASE RULES

- Use clean schema naming
- Always include:
  - id
  - created_at
- Use relationships properly
- Avoid redundant tables

---

## 🎨 UI RULES

- Use shadcn/ui components where possible
- Maintain consistent spacing and layout
- Use Tailwind utility classes
- Build reusable components

---

## 💳 PAYMENT RULES

- Use Paystack as default
- Abstract logic into `/packages/payments`
- Never hardcode payment logic inside UI

---

## 🚀 PERFORMANCE RULES

- Avoid unnecessary re-renders
- Use server components where possible
- Optimize queries

---

## 🔁 REUSABILITY RULE

Before writing new code:

1. Check `/packages`
2. Check existing components
3. Reuse if possible

---

## ❌ WHAT NOT TO DO

- Do NOT create unnecessary files
- Do NOT hardcode values
- Do NOT break folder structure
- Do NOT over-engineer

---

## ✅ OUTPUT EXPECTATION

- Clean folder structure
- Production-ready code
- Reusable modules
- Minimal bugs

---

## 🧩 FEATURE USAGE RULE

Before building any feature from scratch:

1. Check `/packages/features`
2. If feature exists:
   - Reuse it
   - Extend it if needed
3. Do NOT rebuild existing features

Examples:

- Auth → use features/auth
- Dashboard → use features/dashboard
- Payments → use features/payments

Follow these rules strictly.
