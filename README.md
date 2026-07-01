# live-scorez-ui

React dashboard for **live sports scores** and **real-time match commentary**, powered by the [live-scorez-api](https://github.com/mrcoded/live-scorez-api).

**Live demo backend**: `https://live-scorez.onrender.com`

## Features

- Match list with filtering by sport and status
- Detailed match view with live score and commentary feed
- Real-time updates via WebSocket (subscribe per match)
- Responsive layout: 2-column desktop grid + mobile slide-over drawer
- Dark mode with persisted preference
- Mock-backed visual panels (ratings, standings, momentum) as placeholders

## Tech Stack

- **Build**: Vite + React 19 + TypeScript
- **Styling**: Tailwind CSS v3 + CSS variables
- **UI**: shadcn/ui primitives
- **Server state**: TanStack Query v5
- **Client state**: Redux Toolkit
- **Routing**: React Router v7
- **Validation**: Zod
- **Icons**: lucide-react

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (project uses pnpm as package manager)

```bash
pnpm install
pnpm dev          # start dev server (http://localhost:5173)
pnpm build        # type-check + production build
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm lint:fix     # eslint --fix
```

The dev server proxies `/api` and `/ws` to the deployed backend by default, so the app works out of the box against live data.

## Environment Variables

Create `.env` (or `.env.local`) if you need to override:

| Variable            | Description                   | Default                     |
| ------------------- | ----------------------------- | --------------------------- |
| `VITE_API_BASE_URL` | REST API root (no trailing /) | `http://localhost:8080/api` |
| `VITE_WS_URL`       | WebSocket URL                 | `ws://localhost:8080/ws`    |

> In development the Vite proxy (`vite.config.ts`) routes to `https://live-scorez.onrender.com` for convenience.

## Project Structure (high level)

```
src/
├── app/                 # Redux store, providers, router
├── components/
│   ├── ui/              # shadcn/ui primitives
│   ├── layout/          # TopNav, drawers
│   ├── matches/         # Match list + rows
│   ├── match-detail/    # Commentary feed, timeline, tabs
│   └── dashboard/       # Main content grid
├── hooks/
│   └── queries/         # TanStack Query hooks (useMatches, useCommentary...)
├── lib/                 # ws-client.ts, api-client.ts, adapters
├── services/            # Service layer (match.service.ts etc.)
├── layouts/             # DashboardLayout (h-screen shell)
├── pages/               # Route pages
├── data/                # Mock data for visual panels
└── types/               # ApiMatch, ApiCommentary, etc.
```

**Data flow rule**: Page → Custom Hook → Service → `lib/api-client.ts` → API. Never call `fetch` or `wsClient` directly from components.

## Key Files

| File                               | Purpose                          |
| ---------------------------------- | -------------------------------- |
| `src/lib/ws-client.ts`             | Singleton WebSocket manager      |
| `src/hooks/use-live-commentary.ts` | Merges REST + live WS commentary |
| `src/hooks/queries/use-matches.ts` | Matches list query               |
| `src/components/live-score/...`    | Main dashboard content           |
| `src/layouts/DashboardLayout.tsx`  | h-screen responsive shell        |
| `src/types/api.ts`                 | Shared API types                 |

## Contributing

1. Create a feature branch from `main`.
2. Follow the data flow and architecture rules (see `AGENTS.md`).
3. Run `pnpm lint:fix && pnpm typecheck` before committing.
4. Use the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).

For AI-assisted development, consult the concise `AGENTS.md`.

## License

Private project.
