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
- Preferred patterns: generous section spacing, balanced heading rhythm, elegant quote styling, consistent photo framing with soft shadows, subtle scroll reveals/card lifts; respect reduced-motion.
- Mobile menu with smooth animation and persistent tappable "Book a call" CTA; trust strip near top; click-to-enlarge gallery on About; per-page SEO (titles, descriptions, social previews); fast device-sized hero images on mobile.

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite + TanStack Start (SSR via Nitro) static-asset build; must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders) for hosting portability.
- **V3 decision (user):** fresh `/v3` version of all four pages with planned refinements; V2 stays untouched as preview — do not promote V2 or V3 to live routes without explicit approval.
- **No database:** contact form uses email-draft flow, kept ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push.
- **Repository architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` is the shared development source for Lovable, Bolt, Claude Code and Codex; GHL-specific build/deploy compatibility handled via GitHub Actions sync (primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push; depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly. Bolt workspace has no git remote; syncing to GitHub happens outside Bolt (e.g., Lovable commits).
- **GHL builds with its own native config, not the primary's:** `@leadconnector/vite-tanstack-config`, newer Vite, TanStack router/start packages, native `vite.config.ts` + `bunfig.toml`, producing `dist/client` + `dist/server`.
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/GHL-build-config edits, preserve Lovable compatibility, preserve all pages/images/content/design, avoid a second lockfile unless required, report dependency changes separately.
- **Dependency revert (user-approved, done in Bolt):** `@lovable.dev/vite-tanstack-config: 2.28.0` moved back from `dependencies` to `devDependencies`; only `package.json`/`package-lock.json` changed; verified (build, TS clean, lint 0/0, tests 3/3). Needs to land on `main` via Lovable side.
- **Sync test (contact-page copy edit):** confirmed working end-to-end, including protected config merging and production build validation on the GHL side.
- **Bolt hosting diagnosis (no changes made, awaiting approval):** Bolt Publish fails ("couldn't find build output directory") because the production build outputs to `.output/` (Nitro: `.output/public` + `.output/server`, zero HTML files), while Bolt hosting expects `dist`/`build` with prebuilt HTML; Bolt hosting does **not** support TanStack Start SSR (only Next.js gets server rendering). Proposed safest fix: a Bolt-only static publish setup (separate `build:static` script + Bolt-only config producing prerendered HTML in `dist/`) — shared Lovable build config untouched. Client interactivity (menu, form, lightbox, reveals) works static; only SSR is lost, and GHL already handles SSR hosting with its native config. User to choose: Option A (add Bolt-only static publish config) or Option B (skip Bolt publishing; GHL stays the real host).
- Standing restriction for such tests/fixes: no dependency versions or placement changes, no workflow edits, no static SPA conversion of the shared build, no design/content/routing changes, no GHL repo changes.

## Open questions & assumptions

- Open: user decision on Bolt publishing — Option A (Bolt-only static publish config) vs Option B (skip Bolt publish).
- Open: whether/when to promote V3 to live routes — awaiting user review at `/v3`.
- Open: whether the dependency revert lands on primary `main` (must be committed via Lovable) and whether the sync secret is set/valid.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.