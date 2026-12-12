# Project memory

## Product intent & audience

- Marketing website for "The Conscious Nest" — Divya's coaching brand (certified coach, online sessions worldwide, free discovery call).
- Pages: home, about, services, contact; a refined "v2" design exists at `/v2` preview routes.
- Site is synced/served through GoHighLevel; improvements must remain compatible with that viewing/setup pipeline.

## Brand personality & voice

- Calm, editorial, wellness-oriented tone.
- Copy comes from an authoritative shared content document ("Divya's copy") — all wording must be preserved exactly; only layout/visuals may change.
- Testimonials may still be placeholders pending real client quotes.

## Visual design & UX direction

- Mobile-first, highly responsive across phone/tablet/desktop.
- Preferred patterns: generous section spacing, balanced heading rhythm, elegant quote styling, consistent photo framing with soft shadows, subtle scroll reveals/card lifts.
- Must respect reduced-motion preferences.
- Mobile menu should have smooth open/close animation and a persistent, tappable "Book a call" CTA.
- Trust strip near the top (certified coach, online worldwide, free discovery call).
- Optional click-to-enlarge gallery on About page.
- Per-page SEO: titles, descriptions, social share previews.
- Fast hero image loading on mobile (device-sized assets).

## Decisions, constraints & rationale

- Tech stack fixed: React + Vite (static build); must not change so the GoHighLevel sync workflow keeps working.
- All images must be real bundled files (no external placeholders) for hosting portability.
- Promote v2 pages to live routes (`/`, `/about`, `/services`, `/contact`); keep old pages temporarily as hidden fallback until approval.
- Contact form to save enquiries into connected Supabase DB (with validation + thank-you confirmation), keeping the email-draft flow as backup — pending user confirmation.
- Run lint/tests and verify a full build before each push so GoHighLevel always receives a working site.
- Supabase-backed contact flow implies a database connection must be kept in any refactor; no credentials stored in memory.

## Open questions & assumptions

- Awaiting user answers: (1) save enquiries to Supabase vs. email-only; (2) replace live site immediately vs. approve at `/v2` first; (3) whether testimonials are real or placeholders.
- Assumption: all four pages' copy is fully covered by the copy document; verify during build.
- Assumption: GoHighLevel integration only consumes the static build output; no server-side changes needed.