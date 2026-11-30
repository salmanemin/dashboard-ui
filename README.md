# Dashboard UI

A standalone, responsive admin dashboard template for developers to clone, customize, and connect to their own services. The workspace is intentionally powered by local sample data; no backend or authentication service is required.

## Features

- Overview with revenue, customer, order, and conversion summaries
- Interactive, responsive charts for revenue, sales, and traffic sources
- Searchable and filterable user, product, and order views
- User and order detail routes, plus a read/unread message inbox
- Reports with date-range selection and CSV export
- General, profile, appearance, notification, and security preferences
- Persistent light/dark theme, collapsible desktop navigation, mobile drawer
- Typed sample data separated from the presentation layer

## Technology

React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, and Recharts.

## GitHub

Visit [Salman Emin on GitHub](https://github.com/salmanemin).

## Run locally

Use Node.js 20 or newer and a package manager supported by the workspace.

```sh
npm install
npm run dev
```

The surrounding Replit Vite configuration expects `PORT` and `BASE_PATH` to be supplied by the host environment. For a local production build, for example:

```sh
PORT=5000 BASE_PATH=/ npm run build
```

Type-check with `npm run typecheck`. Preview a production build with `npm run serve` and the required host environment variables.

## Customize

- **Sample data:** Edit typed records and chart series in `src/data/mockData.ts`.
- **Theme:** Adjust the CSS variables in `src/index.css`; the `--primary` variable is the main accent. Light and dark palettes are defined separately.
- **Navigation and shell:** Update `src/config/navigation.ts` and the modules in `src/components/layout/`.
- **Shared UI and charts:** Reusable dashboard primitives, charts, and the orders table are in `src/components/common/`, `src/components/charts/`, and `src/components/tables/`.
- **Pages and routes:** Page modules live in `src/pages/`; route composition is kept in `src/App.tsx`.
- **API integration:** Replace implementations in `src/services/mockDashboardService.ts` with typed API operations. Keep mock records in `src/data/mockData.ts`; no API endpoints are called by this template.

## Project structure

```text
src/
  App.tsx                         Small React Router route composition
  config/navigation.ts            Central navigation configuration
  components/
    layout/                       Shared shell, navigation, and toast provider
    common/                       Reusable page, card, metric, status primitives
    charts/                       Revenue, sales, traffic charts and tooltip
    tables/                       Reusable order table
  data/mockData.ts                Typed sample records and chart series
  services/mockDashboardService.ts Replaceable local data-service boundary
  pages/                          Focused route-level page modules
  index.css                       Theme tokens, responsive layout, and styles
```

## Screenshots

Add project screenshots here when preparing a public release.

## Backend integration and deployment

The current interface uses browser state and example data only. Connect your own API, authentication, persistence, and deployment platform before using it as a live admin system. Build output is written to `dist/public`.

## License

MIT. See [LICENSE](./LICENSE).
