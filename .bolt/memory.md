# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; original version live at `/`, V2 preview (client's inspiration site the user replicated) untouched at `/v2`.
- Deployed/served through GoHighLevel.
- Goal: V3+ must be clearly superior to the V2 inspiration, not a copy.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — wording preserved exactly; only layout/visuals may change. Exception: one approved soft rewording in the V3 contact page intro.
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, 100% responsive; same color palette, fonts, and content across variants — only presentation/layout differs.
- Preferred patterns: generous spacing, balanced heading rhythm, elegant quotes, consistent photo framing with soft shadows, subtle scroll reveals/card lifts; respect reduced-motion.
- Mobile menu with smooth animation, persistent "Book a call" CTA, trust strip, click-to-enlarge gallery on About, per-page SEO, fast device-sized hero images.
- **Design variants (user request, built):** `/v3` refined editorial, `/v4` airy journal-style, `/v5` immersive deep-teal coaching studio, `/v6` bright modular garden-grid — 16 preview routes total (4 pages × 4 versions), each with real images, version-aware nav/selector, lightboxes, forms.

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite + TanStack Start (SSR via Nitro) static-asset build; must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders).
- Previews must not be promoted to live routes without explicit approval.
- **No database:** contact form uses email-draft flow, ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push. Project has **no `typecheck` script** — adding one would touch the shared manifest, so it's deliberately unavailable.
- **Repository architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` is shared dev source (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly. **Bolt workspace has no git remote** — pushing to GitHub must happen outside Bolt (e.g., via Lovable commits).
- **GHL builds with its own native config** (`@leadconnector/vite-tanstack-config`, newer Vite, native `vite.config.ts` + `bunfig.toml`, output `dist/client` + `dist/server`).
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/GHL-build-config edits, preserve Lovable compatibility, preserve all pages/images/content/design, avoid a second lockfile, report dependency changes separately.
- **Dependency revert (done in Bolt):** `@lovable.dev/vite-tanstack-config: 2.28.0` moved back to `devDependencies`; verified (build, TS clean, lint, tests). Must land on `main` via Lovable side.
- **Sync test (contact-page copy edit):** confirmed working end-to-end including protected config merging and GHL-side production build.
- **Bolt Publish (diagnosed):** fails because the Nitro build outputs to `.output/` while Bolt hosting expects `dist`/`build` prebuilt HTML; Bolt hosting doesn't support TanStack Start SSR. Do **not** disconnect/reconnect GitHub — sync works and is unrelated. User was offered Option A (skip Bolt publish, GHL as host) vs Option B (Bolt-only static publish config).
- **User chose Option A** — skip Bolt Publish; GHL remains the real host; review previews then promote via sync.
- Standing restriction for tests/fixes: no dependency changes, no workflow edits, no static SPA conversion of the shared build, no design/content/routing changes outside the preview versions, no GHL repo changes.
- Current test suite: 4 passing (includes added route-coverage test).

## Open questions & assumptions

- Open: user review of V3–V6 design variants and choice of which to promote to live routes.
- Open: whether the dependency revert lands on primary `main` (must be committed via Lovable) and whether the sync secret is set/valid.
- Open: committing the V3–V6 work to GitHub via Lovable, since Bolt has no remote.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.