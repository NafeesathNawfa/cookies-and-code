<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Architecture

- Demo app state (inventory, project progress, requests) lives in an in-memory React context in src/lib/store.tsx — prototype has no backend; swap for a real store later.
- Seed/demo content lives in src/lib/placeholder-data.ts — single source for demo user, components, projects, listings.
- Icons are custom SVGs in src/components/icons.tsx — the brief forbids Lucide/generic icon libraries.
- App shell (desktop sidebar, mobile bottom nav) lives in src/routes/__root.tsx and is hidden on the sign-in route "/".
