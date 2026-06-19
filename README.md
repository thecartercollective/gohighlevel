# The Carter Collective CRM (Phase 1 MVP)

Unified contact + pipeline dashboard and production/revenue tracker for The Carter Collective real estate team. Pure client-side React app — no backend, no external APIs. Sample data ships hardcoded and all edits persist to `localStorage`.

## Stack

- React (hooks + context, no Redux)
- Tailwind CSS with brand color palette
- lucide-react icons
- papaparse for CSV import/export

## Getting started

```bash
npm install
npm run dev
```

## Pages

- **Dashboard** — KPI cards, pipeline health, referral leaderboard, recent activity, upcoming closings
- **Contacts** — searchable/filterable list, bulk actions, CSV import/export, inline edit modal
- **Pipelines** — Kanban board (Buyer / Seller / Event Funnel) with drag-and-drop stage changes
- **Closed Deals** — sortable table, summary stats, add new deal form
- **Campaigns** — performance table with ROI, click-through to conversion path contacts
- **Settings** — display name, data export, clear-all-data
