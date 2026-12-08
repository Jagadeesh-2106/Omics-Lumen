# OMICS LUMEN

OMICS LUMEN is a React and TypeScript workspace for multi-omics research interfaces. Phase 1 provides navigation, learning previews, client-side file selection, and clearly labeled dashboard demonstrations.

## Requirements

- Node.js 20.19 or newer
- npm

## Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run build
npm run lint
```

## Application structure

- `src/components/`: reusable navigation, cards, and page controls
- `src/layouts/`: shared application layout
- `src/pages/`: Home, Data Upload, Analysis, Visualizations, Tutorials, and About
- `src/routes/`: React Router configuration and shared navigation items
- `src/styles/`: Tailwind theme and page-specific styles

## Phase 1 scope

Data Upload validates selected file extensions in the browser. Files are not sent to a backend. Analysis and visualization dashboards use static content labeled `DEMO DATA`; no scientific calculations or conclusions are produced. Tutorial entries are introductory previews, not validated protocols.
