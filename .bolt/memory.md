# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; V1 live at `/`, V2 untouched at `/v2`.
- Deployed/served through GoHighLevel.
- **V2 is the authoritative base** for all content, copy, and images — V3–V6 reuse exactly that content with different layouts, never altering V1/V2.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone; wording preserved exactly from V2 source content (one approved soft rewording in V3 contact intro).
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, fully responsive; same brand palette, fonts, and content across versions — only layout/presentation differs.
- **Authoritative brand tokens** (user-directed after layout drift): teal `oklch(0.456 0.067 202.1)`, deep teal `oklch(0.405 0.058 202.1)`, plus mist, sand, ivory, ink, taupe — from the global stylesheet V2 consumes. Never use hex approximations for brand colors.
- **Sticky header (user-mandated):** sticky with proper background — frosted semi-opaque paper with hairline border; open mobile menu gets solid background. Hero top paddings must not assume a transparent overlay header.
- **Buttons (user-mandated):** buttons control their own text color — dark buttons get white text, light buttons get deep-teal text; never place light/ghost buttons on light backgrounds (V3 hero uses teal-outlined style instead).
- **Version isolation (user-mandated after cross-version bleed):** all styling fixes must be done version-wise (separate V3/V4/V5/V6 rules); shared base rules must never affect one version from another's changes.
- **Alignment rules (user-mandated):** section headlines centered where specified (V3 services, V5 services/why-work-with-me headline centered while body copy keeps left alignment); orphaned/last-row cards with no row-mates must always be center-aligned; V5 "truthful moments" section needs fixed image placement and daily-moment cards.
- **Image treatments:** all images (services, story, hero, testimonials, gallery) need hover zoom effects — user flagged their absence as a defect. Avoid abrupt image crops; images must fit their containers responsively.
- **Testimonials (user-mandated):** V3–V5 testimonials were "fully broken" and V4's needed a "complete makeover" — reworked grid/alignment; treat testimonial layout as high-sensitivity in any future edits.
- **Section rhythm:** proper spacing between sections (user flagged cramped section transitions in V5).
- Version layouts: **V3 Editorial** (side-by-side hero, thin-ruled airy sections, two-photo stacks); **V4 Statement** (full-bleed dark photo heroes, centered white type, numbered cards, teal bands); **V5 Homestead** (split hero, arch-topped photos, warm sand sections, staggered testimonials — user asked "does this sound like me?" and wants it improved); **V6 Journal** (asymmetric/overlapping hero card, sticky left rails, mosaic grid, staggered quote columns).
- Shared architecture: shared V2 content module (`content.tsx`, re-export at `src/versions/content`), version-neutral preview shell, shared form helper (`src/versions/form.tsx`); one file per page per version.
- All versions keep: photo lightbox, animated mobile menu, email-draft enquiry form with validation, per-page SEO, reduced-motion support; 16 preview routes (4 pages × 4 versions) with version-aware nav/selector.
- Bug fixed earlier: pipe-separated content strings rendered raw separators — shared `strongRest` helper bolds lead phrases like V2.

## Decisions, constraints & rationale

- Stack fixed: React + Vite + TanStack Start (SSR via Nitro); must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files; no database (email-draft contact form, ready for GHL form integration later).
- Previews must not be promoted to live routes without explicit approval.
- Run lint, tests, **and the TypeScript compiler (`npx tsc --noEmit`)** before every push/completion report — user-mandated; a successful Vite build alone does not prove type-safety. No `typecheck` script (deliberately unavailable — would touch shared manifest); run the compiler directly. User expects exact files-changed/results report per task.
- **Repo architecture:** primary repo `mayank-hc/conscious-nest` (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (workflow depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly. GHL builds with its own native config (`@leadconnector/vite-tanstack-config`, output `dist/client` + `dist/server`).
- **Hard constraints:** no GHL-ifying the primary repo, no workflow/hosting/Vite config edits, no dependency-version or lockfile changes, preserve Lovable compatibility, preserve all pages/images/content/routes/version structures.
- **Bolt Publish (diagnosed):** fails because Nitro outputs to `.output/` while Bolt hosting expects prebuilt `dist`/`build` HTML. User chose to skip Bolt Publish; GHL is the real host. Do not disconnect/reconnect GitHub.
- **Past fixes (done):** `form.tsx` missing `useState` import broke GHL runs #37/#38 — corrected; verified tsc/build/tests/lint clean.
- **Polish pass 1 (done):** root causes of misalignment were (a) shared `.pv-site a { color: inherit; }` outranking per-version button rules, (b) transparent sticky header, (c) hex color drift, (d) oversized hero top paddings. Fixed in shared + version stylesheets. Lesson: brand colors from global tokens only; new `base.css` shared rules can silently override version styling.
- **Polish pass 2 (done, user feedback on V3–V6):** fixes isolated to version stylesheets plus one V5 story-row class and shared footer small-screen centering — hero spacing/grid placement, image crops, hover zoom on all images, centered orphaned cards/testimonials at all breakpoints, V4 testimonial/card rework, V5 story image placement, V6 mosaic/stagger overflow, footer alignment. Changed: `public/versions/base.css`, `v3.css`–`v6.css`, `src/versions/v5/about.tsx`. All checks pass. User's feedback was homepage-focused — inner pages likely have similar issues; audit all pages per version.

## Open questions & assumptions

- Open: user re-review of V3–V6 (all pages, not just home) after polish pass 2; which version to promote to live routes.
- Open: whether the dependency revert (`@lovable.dev/vite-tanstack-config` in devDependencies) lands on primary `main` via Lovable, and whether the sync secret is set/valid.
- Open: confirming sync runs (#39+) go green after the form.tsx fix; clarify Bolt's native GitHub push path for committing to `main`.
- Assumption: V2 content module fully covers all four pages' copy; verify against V2 during build.
- Assumption: GHL integration only consumes build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.
- Assumption: V5 "Homestead" tone is broadly right for the user's brand identity, pending their answer to "does this sound like you?"; image placement in mid-section slots needs their confirmation.