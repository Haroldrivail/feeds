# NewsFeeds

Editorial broadsheet news aggregator built with React 19, React Router 7, Tailwind CSS v4, Lucide icons, and NewsAPI.

## Features

- **Editorial Broadsheet Layout**: Magazine/newspaper hierarchy powered by `Newsreader`, `IBM Plex Sans`, and `JetBrains Mono` typography.
- **Accessible Light & Dark Themes**: High-contrast WCAG AA tokens with persistent theme switching (`ThemeProvider`).
- **Topic & Keyword Discovery**: Browse headlines across seven desks (`Business`, `Technology`, `Science`, `Health`, `Sports`, `Entertainment`, `General`) and filter by keyword.
- **Infinite Scroll**: Progressive feed loading via `useInfiniteScroll` with skeleton loaders and back-to-top navigation.
- **Offline Fallback Edition**: Built-in curated catalog (`src/data/fallbackNews.js` with editorial covers in `public/covers/`) so the app renders immediately even without a NewsAPI key or live network access.

## Tech Stack

- React 19 & React DOM 19
- React Router DOM 7
- Tailwind CSS v4 (`@tailwindcss/vite`, no DaisyUI)
- Lucide React icons
- Vite 7 & ESLint 9

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Optional: a free NewsAPI key from [newsapi.org](https://newsapi.org) (the app runs immediately with fallback articles if omitted)

### Installation

```bash
git clone https://github.com/Haroldrivail/feeds.git
cd feeds
npm install
cp .env.example .env   # optional — configures live NewsAPI requests in development
npm run dev
```

Open `http://localhost:5173` (or your configured Vite dev port).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

## Environment Variables

| Variable | Description | Default / Notes |
| --- | --- | --- |
| `VITE_API_KEY` | Your NewsAPI key (development) | Omit or leave unset to browse the offline fallback edition |
| `VITE_API_BASE_URL` | NewsAPI v2 base URL (development) | `https://newsapi.org/v2` |

In production builds (`import.meta.env.PROD`), `src/utils/api.jsx` requests `/api/news` rather than embedding `VITE_API_KEY` in client requests.

## Project Structure

```text
public/
└── covers/           # Generated editorial cover photography for fallback editions
src/
├── components/       # UI components (Header, FeedCard, SearchForm, ThemeProvider, etc.)
├── contexts/         # React context providers (ThemeContext)
├── data/             # Category definitions and curated fallback articles
├── hooks/            # Custom hooks (useInfiniteScroll)
├── layouts/          # Page shell layout (Layout)
├── pages/            # Route pages (Home, Topics, TopicArticles, About, Contact)
└── utils/            # NewsAPI fetch helpers, cache, and fallback query logic
```

## License

MIT
