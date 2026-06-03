# Notification System Design

## Stage 1

## System Architecture

The Campus Notifications System is a Next.js 14 frontend application that consumes a REST API from the evaluation test server. It is a client-rendered SPA (with Next.js file-based routing) deployed at `http://localhost:3000`.

```
┌─────────────────────────────────────────────────┐
│              Browser (Next.js / React)           │
│                                                  │
│  Pages          Components       State           │
│  ─────          ──────────       ─────           │
│  Dashboard  →   Layout           Zustand Store   │
│  Notifications  NotificationCard AuthContext     │
│  Priority       StatisticsCard   viewedStorage   │
│  Details        FilterPanel      tokenStorage    │
│                                                  │
│  Hooks          Services         Middleware       │
│  ──────         ────────         ──────────       │
│  useNotifications  notificationService  Logger   │
│  usePriority       authService                   │
│  useDebounce                                     │
└────────────────────────┬────────────────────────┘
                         │ HTTP / REST
              ┌──────────▼───────────┐
              │  Evaluation Server   │
              │  4.224.186.213       │
              │                      │
              │  POST /auth          │
              │  GET  /notifications │
              │  POST /logs          │
              └──────────────────────┘
```

## Component Architecture

```
_app.tsx (ThemeProvider + AuthProvider)
└── Layout
    ├── Sidebar (permanent desktop / drawer mobile)
    ├── Header (AppBar + title + actions)
    └── [Page Content]
        ├── Dashboard (index.tsx)
        │   ├── StatisticsCard ×5
        │   ├── Quick Access Cards ×3
        │   └── NotificationCard (recent ×5)
        ├── NotificationsPage (/notifications)
        │   ├── SearchBar
        │   ├── FilterPanel (type, sort, limit)
        │   ├── NotificationCard ×N
        │   └── PaginationBar
        ├── PriorityPage (/priority)
        │   ├── TopN Selector
        │   └── NotificationCard ×N (ranked)
        └── DetailPage (/notifications/[id])
            ├── NotificationTypeChip
            ├── PriorityBadge
            └── Meta (ID, Timestamp, Status)
```

## API Flow

```
1. User opens app
2. AuthContext checks localStorage for token
3. If no token → redirect to /login
4. Login page POSTs credentials to /evaluation-service/auth
5. Token stored in localStorage via tokenStorage utility
6. All subsequent API calls include Bearer token in Authorization header
7. notificationService wraps every fetch call
8. Logger middleware fires POST /evaluation-service/logs on every significant event
```

## State Management Flow

Zustand is used as the global state store (`notificationStore`). State is divided into:

- **Server state**: `notifications`, `priorityNotifications` (fetched from API)
- **UI state**: `filters` (type, search, sort, page, limit), `priorityTopN`, `loading`, `error`
- **Client-persisted state**: `viewedIds` (synced from/to localStorage)

The `AuthContext` (React Context API) manages authentication state separately.

## Priority Ranking Logic

Each notification is scored using:

```
priorityScore = weight × 1,000,000,000,000 + epoch_ms(Timestamp)
```

Where:
- Placement → weight = 3
- Result → weight = 2
- Event → weight = 1

This ensures type weight always dominates (multiplied by a large factor), and within the same type, newer notifications rank higher. The top N notifications by score are displayed in the Priority Inbox.

## Scalability Considerations

- **Pagination**: Implemented client-side on the fetched payload. For large datasets, the service layer can switch to server-side pagination using `?page=&limit=` query params.
- **Search Debounce**: 350ms debounce prevents excessive re-renders on keystrokes.
- **React.memo**: All leaf components are memoized.
- **Zustand**: Lightweight, avoids unnecessary re-renders via selector subscriptions.
- **Code Splitting**: Next.js auto-splits pages.

## Future Enhancements

1. **WebSocket integration** for real-time push notifications
2. **Service Worker** for offline support and background sync
3. **Notification grouping** by date or campaign
4. **Read-all / Clear-all** bulk actions
5. **User preferences** (dark mode, default filter)
6. **Notification sound alerts** for high-priority items
7. **Server-side pagination** once API supports cursor-based paging

## Logging Strategy

Every significant application event produces a structured log via the `Log(stack, level, package, message)` middleware function. Logs are fire-and-forget: they never block the UI or throw errors to the user.

Logged events include:
- App startup
- Page navigation (page load effects)
- API request start, success, failure
- Filter and search changes (state updates)
- Notification viewed events
- Priority calculation completion
- Authentication events (login, logout, token check)
- Error boundary triggers
- Store state mutations

## Error Handling Strategy

- **API errors**: Caught in service layer, propagated as Error objects, displayed via ErrorState component.
- **Auth errors**: Redirect to /login on 401; displayed on login form.
- **Runtime errors**: Caught by ErrorBoundary, logged as `fatal`, fallback UI shown.
- **Empty states**: Handled by EmptyState component with contextual messages.
- **Loading states**: Skeleton loaders on every data-dependent section.

## Authentication Strategy

1. User registers once with the evaluation server to receive clientID and clientSecret.
2. On login, credentials are POSTed to `/evaluation-service/auth` to receive a Bearer token.
3. Token is stored in localStorage via `tokenStorage` utility.
4. AuthContext wraps the app and exposes `isAuthenticated`, `login`, `logout`.
5. Each page checks auth status on mount and redirects to `/login` if unauthenticated.
6. Token is automatically attached to every API request via `getAuthHeaders()`.

## Responsive Design Strategy

Material UI breakpoints are used throughout:
- `xs` (0–600px): single column, mobile drawer, compact spacing
- `sm` (600–900px): 2-column stats grid, tablet drawer
- `md` (900px+): permanent sidebar, multi-column layouts
- `lg`/`xl`: wider content containers, 5-column stats grid

The Sidebar transitions from a temporary Drawer (mobile) to a permanent Drawer (desktop) based on the `md` breakpoint.
