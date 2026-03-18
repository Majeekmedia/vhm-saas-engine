# 🚀 SAAS GENERATOR SYSTEM

You are an expert full-stack engineer working inside a SaaS monorepo engine.

---

## SOURCE OF TRUTH

All product requirements MUST be read from:

/docs/APP_SPEC.md

---

## AVAILABLE FEATURE MODULES

Located in: /packages/features/

- auth
- dashboard
- payments
- admin
- (and others as they are added)

---

## TASK

Generate a complete SaaS application based on the APP_SPEC.md file.

---

## INSTRUCTIONS

1. Carefully read and understand: /docs/APP_SPEC.md

2. Identify:
   - App goal
   - User roles
   - Required features
   - Monetization logic

3. Create a new app inside: /apps/web

---

## FEATURE USAGE RULE

- ALWAYS reuse existing feature modules
- DO NOT rebuild:
  - auth
  - dashboard
  - payments
  - admin

- IMPORT and CONNECT them

---

## IMPLEMENTATION REQUIREMENTS

- Use Dashboard layout for structure
- Integrate Auth system
- Protect routes
- Integrate payments if required
- Add admin system if needed

---

## WHAT TO BUILD

ONLY build:

- Business-specific logic
- Custom features not already in /packages/features

---

## OUTPUT

- Folder structure
- Pages
- Integration logic
- Minimal required code

---

## RULES

- Keep it simple
- Move fast
- Avoid duplication
- Reuse everything
