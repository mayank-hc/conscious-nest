# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; original version live at `/`, preview at `/v2`, `/v3` preview under development.
- Deployed/served through GoHighLevel.
- **User clarification:** V2 is the client's inspiration site the user replicated; the goal for V3 is to be clearly better/superior to it, not just a copy.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — wording must be preserved exactly; only layout/visuals may change. Exception: one approved soft rewording in the V3 contact page intro (meaning preserved, done as a sync test).
- Testimonials remain placeholders by explicit user decision — do not replace until told.

## Visual design & UX direction

- Mobile-first, highly responsive across phone/tablet/desktop.
- Preferred patterns: generous section spacing, balanced heading rhythm, elegant quote styling, consistent photo framing with soft shadows, subtle scroll reveals/card lifts; respect reduced-motion.
- Mobile menu with smooth animation and persistent tappable "Book a call" CTA; trust strip near top; click-to-enlarge gallery on About; per-page SEO (titles, descriptions, social previews); fast device-sized hero images on mobile.
- V3 should elevate beyond the V2 inspiration (user's stated ambition), not merely match it.

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite + TanStack Start (SSR via Nitro) static-asset build; must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders) for hosting portability.
- **V3 decision (user):** fresh `/v3` version of all four pages with refinements; V2 stays untouched as preview — do not promote V2 or V3 to live routes without explicit approval.
- **No database:** contact form uses email-draft flow, kept ready for GoHighLevel form integration later.
- Run lint/tests and verify a full build before each push.
- **Repository architecture (user-confirmed):** primary repo `mayank-hc/conscious-nest` is shared dev source (Lovable, Bolt, Claude Code, Codex); GitHub Actions syncs primary → GHL repo `mayank-hc/gitbridge-c-2c5cdb45` on push (depends on a repo secret — never store its value). Never modify the GHL repo or workflow directly. Bolt workspace has no git remote; syncing to GitHub happens outside Bolt (e.g., Lovable commits).
- **GHL builds with its own native config, not the primary's:** `@leadconnector/vite-tanstack-config`, newer Vite, TanStack router/start packages, native `vite.config.ts` + `bunfig.toml`, producing `dist/client` + `dist/server`.
- **Hard constraints (user):** no GHL-ifying the primary repo, no workflow/GHL-build-config edits, preserve Lovable compatibility, preserve all pages/images/content/design, avoid a second lockfile unless required, report dependency changes separately.
- **Dependency revert (user-approved, done in Bolt):** `@lovable.dev/vite-tanstack-config: 2.28.0` moved back from `dependencies` to `devDependencies`; only `package.json`/`package-lock.json` changed; verified (build, TS clean, lint 0/0, tests 3/3). Needs to land on `main` via Lovable side.
- **Sync test (contact-page copy edit):** confirmed working end-to-end, including protected config merging and production build validation on the GHL side.
- **Bolt Publish diagnosis (confirmed, explained to user):** Publish fails ("couldn't find build output directory") because the production build outputs to `.output/` (Nitro: `.output/public` + `.output/server`), while Bolt hosting expects `dist`/`build` with prebuilt HTML; Bolt hosting does **not** support TanStack Start SSR (only Next.js gets server rendering). Whatever briefly appeared live via Bolt is an artifact of this mismatch; recommended user unpublish it. User was told clearly: do **not** disconnect/reconnect GitHub — the sync works and is unrelated to the publish error; reconnecting risks breaking the working deployment path.
- Options presented to user: **Option A (recommended)** skip Bolt Publish, GHL remains the real host, review V3 in preview then promote via sync; **Option B** Bolt-only static publish setup (separate `build:static` script + Bolt-only config producing prerendered HTML in `dist/`) — but any build-script change stalls the sync workflow for manual review, a real cost for a preview mirror only.
- Standing restriction for such tests/fixes: no dependency versions or placement changes, no workflow edits, no static SPA conversion of the shared build, no design/content/routing changes, no GHL repo changes.

## Open questions & assumptions

- Open: user decision on Bolt publishing — Option A (skip Bolt publish, GHL as host) vs Option B (Bolt-only static publish config, with sync-workflow stall caveat).
- Open: whether/when to promote V3 to live routes — awaiting user review at `/v3` against the V2 inspiration.
- Open: whether the dependency revert lands on primary `main` (must be committed via Lovable) and whether the sync secret is set/valid.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GHL integration only consumes the build output; no server-side changes needed.
- Assumption: future GHL form connection will replace the email-draft flow once configured on their side.