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

## Painel KiCk
- Visual: classes do tema do kickbotinfo (no fim de src/styles.css) e tokens --bg/--fg/...; shadcn tokens apontam para eles. Why: o site deve ser idêntico ao kickbotinfo.
- Login próprio por telefone + código WhatsApp (tabelas usuarios/sessoes), não Supabase Auth. Why: regra do plano, sem e-mail nem senha.
- Tabelas públicas só têm grant para service_role e RLS sem políticas; todo acesso passa por server functions/rotas. Why: auth própria, nada exposto ao navegador.
- Bot online = batida há no máximo 90 s (src/lib/status.server.ts). Why: regra 10 do plano.
