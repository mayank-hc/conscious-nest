# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; original V1 live at `/`, V2 untouched at `/v2`.
- Deployed/served through GoHighLevel.
- **V2 is the authoritative base** for all content, copy, and images across every page — V3–V6 reuse exactly that content with different layouts, never altering V1/V2.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone; wording preserved exactly from V2 source content (one approved soft rewording in V3 contact intro).
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, fully responsive; same brand palette, fonts, and content across versions — only layout/presentation differs.
- **Authoritative brand tokens** (user-directed after layout drift complaints): teal `oklch(0.456 0.067 202.1)`, deep teal `oklch(0.405 0.058 202.1)`, plus mist, sand, ivory, ink, taupe — from the global stylesheet V2 consumes. Never use hex approximations for brand colors.
- **Sticky header (user-mandated):** must be sticky with a proper background — now frosted semi-opaque paper with hairline border; open mobile menu gets solid background. Hero top paddings must not assume a transparent overlay header.
- **Buttons (user-mandated):** buttons always control their own text color regardless of shared link rules — dark buttons get white text, light buttons get deep-teal text; never place light/ghost buttons on light backgrounds (V3 hero uses teal-outlined style instead).
- V3–V6 are genuinely separate layouts built from V2's copy + image set, each with own markup/stylesheet over shared tokens:
  - **V3 Editorial** — side-by-side hero, thin-ruled airy sections, two-photo story stacks.
  - **V4 Statement** — full-bleed dark photo heroes, centered white type, numbered cards, teal bands.
  - **V5 Homestead** — split hero with full-height photo panel, arch-topped photos, warm sand sections, staggered testimonials.
  - **V6 Journal** — asymmetric/overlapping hero card, sticky left rails, mosaic grid, staggered quote columns.
- Shared architecture: shared V2 content module (`content.tsx`, re-export at `src/versions/content`), version-neutral preview shell, shared form helper (`src/versions/form.tsx`); one file per page per version.
- All versions keep: photo lightbox, animated mobile menu, email-draft enquiry form with validation, per-page SEO, reduced-motion support; 16 preview routes (4 pages × 4 versions) with version-aware nav/selector.
- Bug fixed: pipe-separated content strings rendered raw separators — shared `strongRest` helper bolds lead phrases like V2.

## Decisions, constraints & rationale

- Stack fixed: React + Vite + TanStack Start (SSR via Nitro); must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files; no database (email-draft contact form, ready for GHL form integration later).
- Previews must not be promoted to live routes without explicit approval.
- Run lint, tests, **and the TypeScript compiler (`npx tsc --noEmit`)** before every push/completion report — user-mandated; a successful Vite build alone does not prove type-safety. No `typecheck` script (deliberately unavailable — would touch shared manifest); running the compiler directly is fine. User expects exact files-changed/results report per task.
- **Repo architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (workflow depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly.
- **GHL builds with its own native config** (`@leadconnector/vite-tanstack-config`, newer Vite, output `dist/client` + `dist/server`).
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/hosting/Vite config edits, no dependency-version or lockfile changes, preserve Lovable compatibility, preserve all pages/images/content/design/routes/version structures.
- **Bolt Publish (diagnosed):** fails because Nitro outputs to `.output/` while Bolt hosting expects prebuilt `dist`/`build` HTML. User chose Option A: skip Bolt Publish; GHL is the real host. Do not disconnect/reconnect GitHub.
- **TS fix (done):** `src/versions/form.tsx` missing `useState` import broke GHL workflow runs #37/#38; corrected to `import { useState, type ReactNode } from "react"`. Verified: tsc clean, build passes, tests 4/4, lint clean (119 files), all 16 routes intact.
- **Preview polish pass (done, per user complaint that V3–V6 were misaligned):** root causes were (a) shared `.pv-site a { color: inherit; }` outranking per-version button rules, (b) transparent sticky header, (c) hex color drift from brand tokens, (d) oversized hero top paddings sized for overlay header. All fixed in shared stylesheet + version sheets; verified tsc/tests/build/lint clean. Lesson: brand colors must come from global stylesheet tokens, and new shared base rules in `base.css` can silently override version-level styling.

## Open questions & assumptions

- Open: user visual re-review of V3–V6 after the polish pass, and choice of which to promote to live routes.
- Open: whether the dependency revert (`@lovable.dev/vite-tanstack-config` in devDependencies) lands on primary `main` via Lovable, and whether the sync secret is set/valid.
- Open: confirming next sync run (#39+) goes green after the form.tsx fix; clarify Bolt's native GitHub push path for committing fixes to `main`.
- Assumption: V2 content module fully covers all four pages' copy; verify against V2 during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.