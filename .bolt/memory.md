# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; original V1 live at `/`, V2 untouched at `/v2`.
- Deployed/served through GoHighLevel.
- **V2 is the authoritative base** for all content, copy, and images across every page — V3–V6 must reuse exactly that content with completely different layouts, never altering V1/V2.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone; wording preserved exactly from the V2 source content. Exception: one approved soft rewording in the V3 contact page intro.
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, fully responsive; same brand palette, fonts, and content across versions — only layout/presentation differs.
- **Rebuilt (done):** V3–V6 were initially just re-skinned copies of V3 markup; user rejected this. They are now genuinely separate layouts built from V2's copy + image set, each with its own markup files and stylesheet over shared tokens:
  - **V3 Editorial** — side-by-side hero, thin-ruled airy sections, two-photo story stacks.
  - **V4 Statement** — full-bleed dark photo heroes, centered white type, numbered cards, teal bands.
  - **V5 Homestead** — split hero with full-height photo panel, arch-topped photos, warm sand sections, staggered testimonials.
  - **V6 Journal** — asymmetric/overlapping hero card, sticky left rails, mosaic grid, staggered quote columns.
- Shared architecture: one shared V2 content module (`content.tsx` with re-export at `src/versions/content`), version-neutral preview shell, shared form helper; per-version page files (`one file per page per version`).
- All versions keep: photo lightbox, animated mobile menu, email-draft enquiry form with validation, per-page SEO, reduced-motion support; 16 preview routes (4 pages × 4 versions) with version-aware nav/selector.
- Bug fixed: pipe-separated content strings ("traditional vs conscious" lists, "Imagine being able to" checklists) rendered raw separators — shared `strongRest` helper now bolds lead phrases exactly like V2.

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite + TanStack Start (SSR via Nitro) static-asset build; must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders).
- Previews must not be promoted to live routes without explicit approval.
- **No database:** contact form uses email-draft flow, ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push; no `typecheck` script (deliberately unavailable — would touch shared manifest).
- **Repo architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` is shared dev source (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (workflow depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly. **Bolt workspace has no git remote** — GitHub pushes must happen outside Bolt (e.g., via Lovable commits).
- **GHL builds with its own native config** (`@leadconnector/vite-tanstack-config`, newer Vite, native `vite.config.ts` + `bunfig.toml`, output `dist/client` + `dist/server`).
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/GHL-build-config edits, preserve Lovable compatibility, preserve all pages/images/content/design, avoid a second lockfile, report dependency changes separately.
- **Dependency revert (done in Bolt):** `@lovable.dev/vite-tanstack-config: 2.28.0` moved back to `devDependencies`; verified (build, TS clean, lint, tests). Must land on `main` via Lovable side.
- **Sync test (contact-page copy edit):** confirmed working end-to-end including protected config merging and GHL-side production build.
- **Bolt Publish (diagnosed):** fails because the Nitro build outputs to `.output/` while Bolt hosting expects prebuilt `dist`/`build` HTML; Bolt hosting doesn't support TanStack Start SSR. Do **not** disconnect/reconnect GitHub — sync works and is unrelated.
- **User chose Option A:** skip Bolt Publish; GHL remains the real host; review previews then promote via sync.
- Standing restriction: no dependency changes, no workflow edits, no static SPA conversion, no design/content/routing changes outside the preview versions, no GHL repo changes.
- **V3–V6 rebuild verification:** build passes, lint clean (119 files), tests 4/4 passing, all 16 routes registered; V1/V2 files unmodified. Layouts verified in code/build only, not visually.

## Open questions & assumptions

- Open: user visual review of V3–V6 layouts (built from V2 base) and choice of which to promote to live routes.
- Open: whether the dependency revert lands on primary `main` (must be committed via Lovable) and whether the sync secret is set/valid.
- Open: committing the V3–V6 work to GitHub via Lovable, since Bolt has no remote.
- Assumption: V2 content module fully covers all four pages' copy; verify against V2 during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.