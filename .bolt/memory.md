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
- Run lint, tests, **and the TypeScript compiler (`npx tsc --noEmit` or `bun run tsc --noEmit`) before every push/completion report** — user-mandated; a successful Vite build alone does not prove type-safety. No `typecheck` script (deliberately unavailable — would touch shared manifest); running the compiler directly is fine.
- **Repo architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (workflow depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly.
- **GHL builds with its own native config** (`@leadconnector/vite-tanstack-config`, newer Vite, output `dist/client` + `dist/server`).
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/hosting/Vite config edits, no dependency-version or lockfile changes, preserve Lovable compatibility, preserve all pages/images/content/design/routes/version structures.
- **Bolt Publish (diagnosed):** fails because Nitro outputs to `.output/` while Bolt hosting expects prebuilt `dist`/`build` HTML; Bolt hosting doesn't support TanStack Start SSR. Do not disconnect/reconnect GitHub — sync works and is unrelated. **User chose Option A:** skip Bolt Publish; GHL is the real host.
- **TS fix (done):** `src/versions/form.tsx` missing `useState` import (broke GHL workflow runs #37/#38). Corrected to `import { useState, type ReactNode } from "react"`. Verified: tsc clean, build passes, tests 4/4, lint clean (119 files), all 16 routes intact, contact forms render without runtime errors. User expects exact files-changed/results report per task.

## Open questions & assumptions

- Open: user visual review of V3–V6 layouts and choice of which to promote to live routes.
- Open: whether the dependency revert (`@lovable.dev/vite-tanstack-config` in devDependencies) lands on primary `main` via Lovable, and whether the sync secret is set/valid.
- Open: confirming next sync run (#39+) goes green after the form.tsx fix; clarify Bolt's native GitHub push path for committing fixes to `main`.
- Assumption: V2 content module fully covers all four pages' copy; verify against V2 during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.