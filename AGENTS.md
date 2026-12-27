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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Shared app state lives in `src/components/gg/GGProvider.tsx` (React Context persisted to localStorage, synced across tabs by the `storage` event); pure state helpers and types in `src/lib/gg-state.ts`. Why: the teacher remote, smartboard and parent views must stay in sync without a backend.
- The signed-in role is per-tab in sessionStorage (`src/components/gg/session.tsx`); each role route guards itself and there is no cross-role navigation. Why: teacher and smartboard run side by side in separate tabs.
- Lesson content is data in `src/lib/lessons.ts`; views render from it and never hard-code lesson copy. Why: six lessons share one smartboard, teacher and parent flow.
- Illustration and UI colours are CSS tokens in `src/styles.css` (`var(--sprout)` etc.), also inside SVG fills. Why: one palette source.
