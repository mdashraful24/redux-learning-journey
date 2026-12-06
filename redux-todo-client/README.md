# Redux Todo Client

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![RTK Query](https://img.shields.io/badge/RTK_Query-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/rtk-query/overview)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

A full-stack todo frontend built with React, Redux Toolkit, RTK Query, React Router, and Tailwind CSS. It consumes a MongoDB-backed Express API for task CRUD operations and uses Redux for UI filters, sorting, and pagination state.

The client supports task creation and editing, server-side searching and filtering, sorting, paginated task lists, task detail pages, and Radix/shadcn-style UI components.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Quick Start](#quick-start)
- [Available Commands](#available-commands)
- [Project Structure](#project-structure)
- [Redux and RTK Query](#redux-and-rtk-query)
- [API Integration](#api-integration)
- [Routes](#routes)
- [Data Model](#data-model)
- [Known Implementation Status](#known-implementation-status)
- [Troubleshooting](#troubleshooting)

## Features

- Create tasks with a title, description, status, and priority
- Edit existing tasks
- Search tasks by title or description
- Filter tasks by status or priority
- Sort tasks by newest, oldest, or priority
- Navigate paginated task results
- View complete task details on a dedicated route
- Relative created and updated timestamps
- Loading, empty, no-match, and error states
- Toast feedback for create and update operations
- Responsive Tailwind CSS layout

## Technology Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Server state | Redux Toolkit and RTK Query |
| Client state | Redux Toolkit slice |
| Routing | React Router |
| Forms | React Hook Form |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI and shadcn-style components |
| Notifications | Sonner |
| Dates | date-fns |
| Icons | Lucide React |
| Build tool | Vite |
| Package manager | Bun |
| Backend | Express and MongoDB |

## Architecture

```text
React components
       |
       +--> Redux filters slice --> query parameters
       |
       +--> RTK Query hooks --> Express API --> MongoDB
                                   |
                                   +--> /api/tasks
```

- **RTK Query** owns API loading, caching, mutation, and invalidation state.
- **The filters slice** owns search text, status, priority, sort mode, and page number.
- **React Router** provides the task list and task detail screens.
- **React Hook Form** manages task form state.
- **The Express server** validates requests and performs MongoDB operations.

## Prerequisites

- [Bun](https://bun.sh/) 1.2 or newer
- [MongoDB](https://www.mongodb.com/) or a MongoDB Atlas connection
- [Git](https://git-scm.com/)

## Environment Setup

The client reads the backend URL from `VITE_API_URL`.

Create or update `redux-todo-client/.env.local`:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

The server uses [`redux-todo-server/.env.example`](../redux-todo-server/.env.example) as a template:

```dotenv
MONGODB_URL="mongodb+srv://<username>:<password>@<cluster>/todo?retryWrites=true&w=majority"
FRONTEND_URL="http://localhost:5173"
PORT=5000
```

Copy the example to `.env` inside `redux-todo-server`, replace the MongoDB placeholder, and keep the frontend origin in `FRONTEND_URL`.

Do not commit real database credentials or secret values.

## Quick Start

Start the backend first.

```powershell
cd redux-todo-server
bun install
bun run dev
```

The API runs at `http://localhost:5000` and exposes routes under `/api/tasks`.

In a second terminal, start the client:

```powershell
cd redux-todo-client
bun install
bun run dev
```

Open the Vite URL printed in the terminal, normally [http://localhost:5173](http://localhost:5173).

## Available Commands

Run these commands from `redux-todo-client`.

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server |
| `bun run build` | Run TypeScript project builds and generate `dist/` |
| `bun run lint` | Run ESLint across the project |
| `bun run preview` | Serve the production build locally |

Typical verification flow:

```powershell
bun run lint
bun run build
```

## Project Structure

```text
redux-todo-client/
├── src/
│   ├── components/
│   │   ├── filters/
│   │   │   └── FiltersBar.tsx
│   │   ├── tasks/
│   │   │   ├── TaskFormDialog.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskStats.tsx
│   │   │   └── PriorityBadge.tsx
│   │   └── ui/
│   ├── pages/
│   │   └── TaskDetailPage.tsx
│   ├── redux/
│   │   ├── features/
│   │   │   ├── filters/
│   │   │   └── tasks/
│   │   ├── baseApi.ts
│   │   ├── hooks.ts
│   │   ├── rootReducer.ts
│   │   └── store.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.local
├── vite.config.ts
└── package.json
```

The `@` import alias points to `src/`, as configured in `vite.config.ts`.

## Redux and RTK Query

### Redux filters

The filters slice stores:

| Field | Values |
| --- | --- |
| `query` | Free-text search |
| `status` | `all`, `pending`, `in-progress`, `done` |
| `priority` | `all`, `low`, `medium`, `high` |
| `sort` | `newest`, `oldest`, `priority` |
| `page` | Positive page number |

Changing a filter or search query resets the page to `1`. The Clear action restores the initial filter state.

### RTK Query

The API is configured in [`src/redux/baseApi.ts`](./src/redux/baseApi.ts).

```ts
createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  tagTypes: ["Tasks"],
  endpoints: (build) => ({
    // Task queries and mutations
  }),
});
```

The API slice provides hooks for listing tasks, loading task details, creating tasks, and updating tasks. Successful create and update mutations invalidate the `Tasks` tag so the task list refreshes.

### Typed hooks

[`src/redux/hooks.ts`](./src/redux/hooks.ts) exports `useAppSelector` and `useAppDispatch` for typed Redux access.

## API Integration

The server is expected to use these endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/tasks` | List tasks with search, filters, sorting, and pagination |
| `GET` | `/api/tasks/:id` | Get one task |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/tasks/stats` | Get status and priority totals |

The list endpoint accepts:

```text
query
status=all|pending|in-progress|done
priority=all|low|medium|high
sort=newest|oldest|priority
page
limit
```

The client sends `limit=10` and reads the API pagination metadata:

```ts
{
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Task list, filters, create dialog, and edit dialog |
| `/tasks/:id` | Task details |

## Data Model

```ts
interface ITask {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "done";
  createdAt: number;
  updatedAt: number;
}
```

Create and update form values omit the generated `id` and timestamps:

```ts
interface ITaskInput {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "done";
}
```

## Known Implementation Status

The task list, create flow, edit flow, filters, pagination, and detail route are implemented.

The status-change and delete controls in [`src/components/tasks/TaskItem.tsx`](./src/components/tasks/TaskItem.tsx) are currently placeholders and only log to the console. The stats card is also currently a static placeholder and is not yet connected to the `/api/tasks/stats` endpoint.

The update mutation currently sends a `change` property and should be aligned with the server's direct PATCH body when extending this project.

## Troubleshooting

### The client cannot connect to the API

Confirm the server is running and that `.env.local` contains:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Restart Vite after changing environment variables.

### CORS errors occur

Set the server's `FRONTEND_URL` to the exact Vite origin, normally `http://localhost:5173`.

### MongoDB connection fails

Verify `MONGODB_URL`, network access, database credentials, and Atlas IP allow-list settings.

### A task does not appear after mutation

Confirm that the API response is valid and that RTK Query mutation invalidation is refreshing the `Tasks` tag.

### TypeScript or build errors

Run the project checks separately:

```powershell
bun run lint
bun run build
```

## Repository Context

This client is part of the Redux learning journey. Start with [`../basic-concepts/README.md`](../basic-concepts/README.md) for Redux fundamentals, or use [`../README.md`](../README.md) for the repository overview.
