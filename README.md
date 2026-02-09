# Price Board

Crypto trading price board application.

## Tech Stack

- **Runtime**: Bun
- **Framework**: React 19 + TypeScript (strict mode)
- **Bundler**: Vite 7
- **Routing**: React Router DOM 7
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **State Management**: Redux Toolkit + Redux Saga
- **Icons**: Lucide React

## Getting Started

```bash
bun install
bun dev
```

## Scripts

- `bun dev` — Start dev server
- `bun run build` — Production build
- `bun run lint` — Run ESLint

## Folder Structure

```
src/
├── assets/          # Static assets (images, SVGs)
├── components/      # Shared, reusable UI components
│   └── ui/          # shadcn/ui components (auto-generated)
├── containers/      # Smart components — connect data/state to presentational components
├── layouts/         # Layout components (header, footer, default-layout...)
├── pages/           # Page-level components (one per route)
├── hooks/           # Custom React hooks
├── types/           # Shared TypeScript interfaces and types
├── data/            # Mock data and data constants
├── store/           # Redux store, slices, and sagas
│   ├── slices/      # Redux Toolkit slices (ws, trade, kline, orderBook)
│   └── sagas/       # Redux Saga (WebSocket lifecycle, stream routing)
├── utils/           # Utility functions
│   └── index.ts     # cn() and shared helpers
├── app.tsx          # Root component, routing setup
├── main.tsx         # Entry point
└── global.css       # Global styles, Tailwind config, theme variables
```

Path alias: `@/` maps to `src/`.

### Layer Responsibilities

- **`components/`** — Presentational components. Props in, UI out. No business logic.
- **`containers/`** — Smart components. Data fetching, state management, pass data down to `components/`.
- **`layouts/`** — Layout wrappers. Header, footer, sidebar, shared across pages.
- **`pages/`** — One per route. Compose from `containers/` and `components/`.
- **`store/`** — Redux store. `slices/` for state + reducers, `sagas/` for side effects (WebSocket lifecycle, stream routing).
