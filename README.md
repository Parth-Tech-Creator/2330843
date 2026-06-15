# Campus Notifications System — Frontend

A production-grade Next.js 14 + TypeScript + Material UI application for managing campus notifications.

---

## Features

- **Dashboard** with statistics cards, quick access, and recent notifications
- **All Notifications** page with search, filter by type, sort, pagination
- **Priority Inbox** — top-N notifications ranked by type weight and recency
- **Notification Details** page with auto-mark-as-viewed
- **Viewed/Unread** distinction persisted in localStorage
- **Logging Middleware** — every significant event POSTed to evaluation server
- **Error Boundary** — prevents full app crashes
- **Responsive design** — mobile (320px) through desktop (1440px+)
- **Material UI** throughout — Skeleton loaders, Chips, Drawer, Pagination

---

## Folder Structure

```
src/
├── pages/
│   ├── _app.tsx              # Theme + Auth provider
│   ├── _document.tsx
│   ├── index.tsx             # Dashboard (/)
│   ├── login.tsx             # Login page
│   ├── priority.tsx          # Priority Inbox (/priority)
│   └── notifications/
│       ├── index.tsx         # All Notifications (/notifications)
│       └── [id].tsx          # Detail page (/notifications/:id)
├── components/               # Reusable UI components
├── hooks/                    # Custom React hooks
├── services/                 # API service layer
├── state/                    # Zustand store + Auth context
├── middleware/               # Logger middleware
├── utils/                    # tokenStorage, viewedStorage
├── types/                    # TypeScript interfaces
├── constants/                # Colors, weights, options
└── config/                   # API URLs and constants
```

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
cd notification_app_fe
npm install
```

### Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_BASE_URL=http://4.224.186.213
```

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run type-check` | TypeScript type check |
| `npm run lint` | ESLint check |

---

## Architecture Overview

- **Next.js 14** with Pages Router
- **TypeScript** throughout — no `any` types
- **Material UI v5** for all UI components
- **Zustand** for global notification + filter state
- **React Context** (AuthContext) for authentication state
- **Service Layer** (`notificationService`, `authService`) abstracts all API calls
- **Custom Hooks** (`useNotifications`, `usePriorityNotifications`, `useDebounce`) encapsulate data logic

---

## Logging Middleware

`src/middleware/logger.ts` exposes:

```typescript
Log(stack: LogStack, level: LogLevel, pkg: LogPackage, message: string)
```

Every call:
1. Emits to `console` (debug/info/warn/error) for local visibility
2. POSTs to `POST /evaluation-service/logs` with Bearer auth

Logged events include: app startup, page loads, API requests, filter/search changes, notification views, auth events, error boundary triggers.

---

## Priority Inbox Logic

Priority score per notification:

```
score = TYPE_WEIGHT × 1,000,000,000,000 + epoch_ms(Timestamp)
```

Weights: `Placement = 3`, `Result = 2`, `Event = 1`

This guarantees type dominates the sort; within a type, newer items rank higher. The user can select Top 5 / 10 / 20 / 50.

---

## Screenshots

_Add screenshots of Dashboard, Notifications, Priority Inbox, and Detail pages here._

---

## Future Improvements

- WebSocket for real-time notifications
- Service Worker + offline support
- Dark mode toggle
- Notification grouping by date
- Bulk mark-as-read
- Server-side pagination
  By Parth
