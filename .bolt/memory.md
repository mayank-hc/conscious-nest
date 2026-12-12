# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; versions live at `/` (original) and preview routes `/v2`, with a new `/v3` preview under development.
- Site is synced/served through GoHighLevel; changes must remain compatible with that viewing/setup pipeline.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — all wording must be preserved exactly; only layout/visuals may change.
- Testimonials remain placeholders by explicit user decision — do not replace with real quotes until told.

## Visual design & UX direction

- Mobile-first, highly responsive across phone/tablet/desktop.
- Preferred patterns: generous section spacing, balanced heading rhythm, elegant quote styling, consistent photo framing with soft shadows, subtle scroll reveals/card lifts.
- Must respect reduced-motion preferences.
- Mobile menu with smooth open/close animation and a persistent, tappable "Book a call" CTA.
- Trust strip near the top (certified coach, online worldwide, free discovery call).
- Click-to-enlarge gallery treatment on About page.
- Per-page SEO: titles, descriptions, social share previews.
- Fast hero image loading on mobile (device-sized assets).

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite (static build); must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders) for hosting portability.
- **V3 decision (user):** build a fresh `/v3` version of all four pages with the planned refinements; V2 stays untouched as preview — do not promote V2 (or V3) to live routes without explicit approval.
- **No database:** do not connect Supabase or any DB for enquiries. Contact form uses the email-draft flow; enquiry data will be collected via GoHighLevel's own form integration later — keep form fields/structure ready to plug in.
- Run lint/tests and verify a full build before each push so GoHighLevel always receives a working site.

## Open questions & assumptions

- Open: whether/when to promote V3 to the live routes — awaiting user review at `/v3`.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GoHighLevel integration only consumes the static build output; no server-side changes needed.
- Assumption: future GoHighLevel form connection will replace the email-draft flow once configured on their side.