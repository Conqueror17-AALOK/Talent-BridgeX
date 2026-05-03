# Talent-BridgeX

Talent-BridgeX is a Next.js platform for student learning, profile growth, and AI-assisted opportunity discovery. It combines skill assessment, guided learning, community activity, and role-based dummy authentication in a single App Router project.

## Stack

- Next.js 16
- React 19
- Lucide React
- CSS Modules
- Local persistence with `localStorage` for demo flows

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production check:

```bash
npm run build
```

## Demo Accounts

Use either the autofill buttons on the login page or these credentials directly:

- Student account: `student@talentbridgex.dev` / `student123`
- Admin account: `admin@talentbridgex.dev` / `admin123`

## Main Features

- Dummy login and logout with session-aware navigation
- Protected routes with admin-role handling
- AI skill assessment with saved results
- Learning module listing, detail pages, and persisted progress
- Opportunity browsing with saved application state
- Community posts, likes, and study-group joins with persistence
- AI career assistant with persistent conversation history
- Editable profile experience with saved headline and bio
- Admin dashboard with searchable listing approval workflow

## Project Notes

- Demo state is stored in the browser, so refreshing keeps progress on the same device/browser.
- The app is designed for local/demo usage and does not yet use a real backend or external auth provider.
- The current implementation includes the requested phase completion work for phases 7 through 12, plus phases 14 and 15.
