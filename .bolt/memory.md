# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; original version live at `/`, preview at `/v2`, `/v3` preview under development.
- Deployed/served through GoHighLevel.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — wording must be preserved exactly; only layout/visuals may change. Exception: one approved soft rewording in the V3 contact page intro ("overwhelmed" → "stretched", "you want" → "you'd like to"), meaning preserved, done as a sync test.
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, highly responsive across phone/tablet/desktop.
- Preferred patterns: generous section spacing, balanced heading rhythm, elegant quote styling, consistent photo framing with soft shadows, subtle scroll reveals/card lifts.
- Must respect reduced-motion preferences.
- Mobile menu with smooth open/close animation and persistent, tappable "Book a call" CTA.
- Trust strip near top (certified coach, online worldwide, free discovery call).
- Click-to-enlarge gallery treatment on About page.
- Per-page SEO: titles, descriptions, social share previews.
- Fast hero image loading on mobile (device-sized assets).

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite (static build); must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders) for hosting portability.
- **V3 decision (user):** fresh `/v3` version of all four pages with planned refinements; V2 stays untouched as preview — do not promote V2 or V3 to live routes without explicit approval.
- **No database:** contact form uses email-draft flow, kept ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push.
- **Repository architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` is the shared development source for Lovable, Bolt, Claude Code and Codex; all GHL-specific build/deployment compatibility is handled independently via the GitHub sync workflow (GitHub Actions merges primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push). Never modify the GHL repo directly or the workflow; sync depends on a repo secret (auth token — never store its value). This workspace has no git remote; syncing to GitHub happens outside Bolt (e.g., via Lovable commits).
- **GHL builds with its own native config, not the primary's:** `@leadconnector/vite-tanstack-config`, newer Vite, TanStack router/start packages, native `vite.config.ts` + `bunfig.toml`, producing `dist/client` + `dist/server`.
- **Hard constraints (user):** do not GHL-ify the primary repo, do not modify the sync workflow or GHL-native build config, preserve Lovable compatibility, preserve all pages/images/content/design, avoid a second lockfile unless truly required, report application dependency changes separately.
- **Dependency revert (user-approved, completed in Bolt):** `@lovable.dev/vite-tanstack-config: 2.28.0` moved back from `dependencies` to `devDependencies`; only `package.json` and `package-lock.json` changed. Verified: production build, TypeScript clean, lint 0/0, tests 3/3. Still needs to land on `main` via the Lovable side (Bolt has no git remote).
- Preserve the existing Lovable-native build configuration (`vite.config.ts`, `bunfig.toml`).
- **Sync test (latest change):** user requested a small Contact-page-only copy edit explicitly to test GitHub synchronization; scope restricted to that page — no dependencies, build config, lockfiles, integrations or workflows may be touched for such tests. Change verified (build, lint, tests).

## Open questions & assumptions

- Open: whether/when to promote V3 to live routes — awaiting user review at `/v3`.
- Open: outcome of the current GitHub sync test — whether the contact-page edit reaches `main` and mirrors into the GHL repo.
- Open: whether the dependency revert lands on the primary repo's `main` (must be committed via Lovable since Bolt cannot push) and whether the sync secret is set/valid.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the static build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.