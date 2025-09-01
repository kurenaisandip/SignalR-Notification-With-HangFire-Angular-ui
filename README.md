# school-assignments-app

Angular 17 app that connects to an ASP.NET Core SignalR backend to show real-time assignment notifications.

## Configure

Edit `src/environments/environment.ts` and `src/environments/environment.prod.ts`:

- `apiBaseUrl`: `https://BACKEND_BASE_URL`
- `hubUrl`: `https://BACKEND_BASE_URL/HUB_PATH` (default path is `/hubs/notifications`)
- `withCredentials`: `false` or `true` depending on cookie-based auth

If using Bearer token auth, set the token in localStorage before loading the app:

```js
localStorage.setItem('authToken', '<YOUR_JWT>');
```

## Run

- Install dependencies: `npm install`
- Start dev server: `npm start` (opens at `http://localhost:4200`)
- Build: `npm run build`

## Features

- Auth interceptor attaches `Authorization: Bearer <token>` when present; honors `withCredentials`.
- SignalR service establishes one hub connection, auto-reconnects with backoff, and exposes:
  - `isConnected$`: connection status
  - `newAssignment$`: real-time `NewAssignment` events
  - `assignmentProcessed$`: `AssignmentProcessed` events
- `StudentFeedComponent`: live feed (newest first), connection banner.
- `TeacherAssignComponent`: reactive form to create assignments; shows processed result.

## Backend assumptions

- Hub class: `NotificationHub`, path configurable, default `/hubs/notifications`.
- Events:
  - `NewAssignment`: `{ assignmentId, title, dueDate, classId, subjectId }`
  - `AssignmentProcessed`: `{ success, assignmentId?, classId?, subjectId?, error? }`
- API endpoints (adjust as needed):
  - `POST {apiBaseUrl}/api/assignments`
  - `GET {apiBaseUrl}/api/assignments/mine`
