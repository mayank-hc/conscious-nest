<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

- Site copy lives in src/components/site-content.ts; booking CTAs use BookButton in src/components/site-layout.tsx and go to /contact.
- The coaching page lives at /services; /programs stays as a 301 redirect so old links keep working.
- Page copy must include every line of the client copy doc (Divya_Conscious_Nest_Website_Copy.docx); rewording is fine, dropping lines is not.

- GitHub Actions workflow .github/workflows/sync-to-ghl.yml mirrors main to the GoHighLevel repo mayank-hc/gitbridge-c-2c5cdb45 (Lovable cannot link that repo directly); it needs the SYNC_PAT_GHL repo secret.

- Images are real files in src/assets imported via Vite (no .asset.json pointers) so the site stays portable to external hosting like GoHighLevel.
- V2 keeps the supplied page copy in content modules and uses native React for shared navigation and contact controls; this preserves copy while making interaction accessible.
- Scope the imported v2 stylesheet to `.v2-site` and use global semantic tokens for its refinement layer; this prevents v2 navigation from changing the original site.
- V2 enquiries compose a local email draft and explicitly state that the visitor must send it; never imply a message was delivered without a delivery service.
- Memoize the v2 static markup host so React state updates do not replace DOM nodes containing contact portals; otherwise mounted form controls disappear.
- Keep the homepage floating header in sticky flow with a matching negative margin so the hero image starts at the top without a white navigation strip.
- Keep preview design-direction refinements scoped to `.pv-v3`, `.pv-v4`, `.pv-v5` and `.pv-v6` in their active `public/versions` stylesheets; this isolates editorial, statement, organic and studio layouts from V1/V2 and each other.
- Clickable preview hero photos use the same local URL for display and enlargement; this prevents the enlarged photo drifting from the visible one.

- Scope preview belief-card styling to article/grid children, not pull-quote paragraphs; shared class names otherwise mix prose and card treatments.
- Use full-grid bounds for wide preview cards instead of fixed column spans; this prevents implicit columns when tablet grids shrink.
- Keep the V6 photo-and-signs story in normal flow, not a sticky container taller than the viewport; this prevents scrolling collisions.
- Pair preview comparison rows with a shared subgrid and explicit spaces between bold and regular copy; this preserves aligned rows and readable words.
- Use BrandLogo for all six versions' header and footer branding, with source-controlled transparent crops and a light treatment on dark footers; this keeps the uploaded mark consistent and portable to GoHighLevel.
