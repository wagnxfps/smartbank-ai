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

- All figures come from `src/data/plaid-sandbox.json`, read by `src/lib/finance-data.ts` into integer cents; pages and the assistant derive from it and never infer per-transaction categories or account links. Why: one source keeps charts, cards and answers consistent, and the data must not be extended.
- The assistant (`src/lib/assistant.ts`) is local and rule-based, with no model or network call. Why: the app must run without paid services or external APIs.
- Format money with `formatUSD`, never `Intl`. Why: identical output on server and browser.
- Chat UI is composed from `src/components/ai-elements`; no persistence, single conversation. Why: the user's choice.
- Dark theme only: `:root` in `src/styles.css` holds the dark palette, with no light variant. Why: the brief asks for a dark fintech look.
- Keep `openspec/` and `README.md` in Portuguese and update `tasks.md` when scope changes. Why: required project documentation.
