# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; versions live at `/` (original) and preview routes `/v2`, with `/v3` preview under development.
- Deployed/served through GoHighLevel.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — wording must be preserved exactly; only layout/visuals may change.
- Testimonials remain placeholders by explicit user decision — do not replace with real quotes until told.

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
- **No database:** no Supabase or DB for enquiries; contact form uses email-draft flow, with fields/structure kept ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push.
- **Architecture (user-confirmed):** dual-platform development — the same primary repo `mayank-hc/conscious-nest` is used by both Lovable and Bolt; this workspace is connected to the primary repo only. GHL repo `mayank-hc/gitbridge-c-2c5cdb45` is deployment-only; never modify it directly. GitHub Actions sync merges primary → GHL repo on push, no history rewrite; depends on a repo secret (auth token for pushing to GHL repo — never store its value anywhere).
- **GHL builds with its own native config, not the primary's:** `@leadconnector/vite-tanstack-config` 0.3.3, Vite 8.1.5, `@tanstack/react-router` 1.170.46, `@tanstack/react-start` 1.169.5, `@tanstack/router-plugin` 1.169.0, native GHL `vite.config.ts` + `bunfig.toml`, `.vibe/project.json`. This build produces `dist/client` + `dist/server`, all seven images, passing TS checks and routing tests.
- **Hard constraints (user):** do not GHL-ify the primary repo, do not modify the sync workflow, do not override GHL's native build config, preserve Lovable compatibility, preserve all pages/images/content/design, avoid adding a second lockfile unless truly required, report application dependency changes separately.
- **An earlier fix moved `@lovable.dev/vite-tanstack-config` from devDependencies to dependencies** (in package.json + package-lock.json) to fix a GHL production-only install failure. Assessment delivered: that change is *not* needed for Bolt's own environment (Bolt installs dev deps) and was made solely for GHL deployment; it treats the symptom and may push GHL to build with Lovable's config instead of its native one. Root cause likely: primary repo's build files overwriting GHL-native files during sync merge. Recommended fix: revert the dependency move (primary back to devDependencies) and resolve build-file conflicts on the GHL side or via an approved workflow merge-strategy change. **Revert pending user approval — no further changes until then.**

## Open questions & assumptions

- Open: approval to revert the dependency move (package.json + package-lock.json) so Lovable config returns to devDependencies.
- Open: whether/when to promote V3 to live routes — awaiting user review at `/v3`.
- Open: how GHL-native build files survive sync merges — needs GHL-side commits or an approved workflow merge change.
- Open: whether the sync secret is currently set/valid on the user's repo.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the static build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.