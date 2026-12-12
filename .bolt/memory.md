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
- **Deployment pipeline (confirmed):** GitHub Actions sync workflow mirrors `main` of `mayank-hc/conscious-nest` (pushed via the Lovable-connected repo; the working copy here isn't a git repo) into the GoHighLevel-connected repo `mayank-hc/gitbridge-c-2c5cdb45` on every push, merging without history rewrite. GHL then pulls and publishes; `/v3` pages ship as part of the build output. Sync depends on a repo secret (a token authorizing push to the GHL repo — never store its value anywhere in the project); if syncs fail, check the secret exists.
- **GHL build installs production deps only (`--omit=dev`):** build-config packages (e.g. `@lovable.dev/vite-tanstack-config`) must live in regular `dependencies`, not `devDependencies`. Fixed 2025 build failure caused by this; verified via a production-only install + full build.

## Open questions & assumptions

- Open: whether/when to promote V3 to live routes — awaiting user review at `/v3`.
- Open: whether the `SYNC_PAT_GHL` secret is currently set/valid on the user's repo.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the static build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.