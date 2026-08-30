# SkillPulse — SIH 2026 Industry-Standard Prototype

## Run
1. Install Node.js 18+.
2. Copy `.env.example` to `.env` and add Supabase credentials for LIVE persistence.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the Vite URL shown in the terminal.

Without Supabase credentials, the prototype runs safely in DEMO mode using browser persistence/fallbacks.

## Structure
- `index.html` — clean Vite entry point
- `assets/css/style.css` — all stylesheet rules
- `assets/js/app.js` — application entry/orchestration + existing SkillPulse UI
- `assets/js/*.js` — auth, DB, adaptive assessment, AI matching, verification, jobs, charts, CSV, PDF, TF.js
- `config/supabase.js` — environment-backed Supabase config
- `supabase/schema.sql` — judge-visible Postgres schema
- `public/` — evidence/sample assets

## SIH rubric mapping
- **Working prototype:** complete dashboard and role flows retained.
- **Innovation:** future-demand prediction and explainable skill matching.
- **Technical feasibility:** ES6 modules, Vite, Supabase-ready Postgres schema, API adapter fallbacks.
- **Security/privacy:** RBAC layer, audit logging, consent/privacy UI, RLS-ready schema.
- **Scalability:** modular services, CSV ERP/LMS import, live-data adapter.
- **Evidence:** TF.js training logs and SHA-256 fingerprint verification screenshots.

## QA checklist
- No split-file labels or generated code text are present in the UI.
- No inline `<style>` or large inline `<script>` blocks.
- Charts use canvas.
- Credential verification generates a SHA-256 fingerprint through Web Crypto.
- Job adapter uses `try/catch` with DEMO fallback.
- DEMO/LIVE status is visible.
- Responsive CSS and semantic controls are retained.
- Adaptive assessment module exposes difficulty transitions.

## Production notes
Supabase Auth/RLS and issuer verification APIs require real project credentials and approved provider access. The demo never claims government verification without a connected issuer registry.

## Student Placement Hub
The Student Portal now includes a **Placement Hub**. Students can compare recommended jobs/internships/projects using their Skill Passport, see company/industry details, required skills, match percentage, matched/partial/missing skills, skill gaps to improve, and an **Apply / Open listing** action. Live-feed opportunities use their external application URL; demo opportunities use a clearly non-production search fallback. Demo data is never presented as a real employer application endpoint.
