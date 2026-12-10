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

## Project rules

- Use Vite's relative base (`./`), Start's SPA index shell, and browser hash history with client-rendered routes; fragments are unavailable to SSR, so this avoids hydration mismatches on static-host chapter refreshes.
- `src/lib/sections.ts` is the single face→chapter map; the 3D dice, nav and roll result all read it, so faces and pages can never drift apart.
- Roll logic lives in `src/lib/dice.ts` (pure, tested in `dice.test.ts`); the landed section is read from the die's final orientation, not from the random pick.
- The R3F dice scene is lazy-loaded behind `<ClientOnly>` on `/` so the page text still server-renders.
- Face 5 (/work) lists activities from `src/data/activities.ts`; `year: null` hides the date rather than inventing one.
- Dice sound and speech live in `src/lib/sound.ts` (Web Audio + speechSynthesis, triggered only by a roll); SEO head comes from `pageHead()` in SectionLayout with canonical on the live URL.
- Project PDFs use unchanged same-origin asset links for open/download and lazy page-image previews in an accessible dialog; this avoids PDF iframe limitations on mobile and keeps large documents out of initial page loads.
