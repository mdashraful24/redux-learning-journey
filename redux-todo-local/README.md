# Redux Todo Local

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

A browser-based todo application built with React, Redux Toolkit, TypeScript, and Vite. Tasks and filters are managed locally, persisted in `localStorage`, and restored when the application reloads in the same browser.

This project is the local, persisted companion to the API-backed [`redux-todo-client`](../redux-todo-client/README.md). It demonstrates feature-based Redux state, memoized selectors, browser persistence, and common task-management UI patterns without requiring a backend.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Available Commands](#available-commands)
- [Using the App](#using-the-app)
- [Project Structure](#project-structure)
- [State Architecture](#state-architecture)
- [Task Data](#task-data)
- [Persistence](#persistence)
- [Selectors](#selectors)
- [Learning Exercises](#learning-exercises)
- [Troubleshooting](#troubleshooting)

## Features

- Create tasks with a title, description, status, and priority
- Edit task details
- Change status directly from the task action menu
- Delete tasks
- Search task titles and descriptions
- Filter tasks by status or priority
- Sort tasks by newest or oldest creation time
- View totals for all tasks, statuses, and priorities
- Persist tasks and filters in browser `localStorage`
- Restore persisted state with `redux-persist`
- Receive toast feedback for create, update, status, and delete actions
- Use responsive Radix/shadcn-style UI components

## Technology Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| State management | Redux Toolkit and React Redux |
| Persistence | redux-persist |
| Forms | React Hook Form |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI and shadcn-style components |
| Notifications | Sonner |
| Dates | date-fns |
| Icons | Lucide React |
| Build tool | Vite |
| Package manager | Bun |

## Prerequisites

- [Bun](https://bun.sh/) 1.2 or newer
- [Git](https://git-scm.com/)

## Quick Start

From the repository root:

```powershell
cd redux-todo-local
bun install
bun run dev
```

Open the Vite URL printed in the terminal, normally [http://localhost:5173](http://localhost:5173).

No backend or environment variables are required for the local project.

## Available Commands

Run these commands from `redux-todo-local`.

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
bun run preview
```

## Using the App

1. Select **New Task**.
2. Enter a title and optional description.
3. Choose `pending`, `in-progress`, or `done`.
4. Choose `low`, `medium`, or `high` priority.
5. Select **Create task**.

Use the action menu on a task to:

- Change its status
- Edit it
- Delete it

Use the filter bar to:

- Search title and description text
- Filter by status
- Filter by priority
- Sort by newest or oldest
- Reset search, filter, and sort state

The statistics card summarizes all stored tasks and is not limited by the active search or filters.

### Default filter state

| Field | Default |
| --- | --- |
| Query | Empty |
| Status | `all` |
| Priority | `all` |
| Sort | `newest` |

## Project Structure

```text
redux-todo-local/
├── src/
│   ├── components/
│   │   ├── filters/
│   │   │   └── FiltersBar.tsx
│   │   ├── tasks/
│   │   │   ├── PriorityBadge.tsx
│   │   │   ├── TaskFormDialog.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   └── TaskStats.tsx
│   │   └── ui/
│   ├── lib/
│   ├── redux/
│   │   ├── features/
│   │   │   ├── filters/
│   │   │   └── tasks/
│   │   ├── hooks.ts
│   │   ├── rootReducer.ts
│   │   └── store.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── vite.config.ts
└── package.json
```

The `@/` import alias maps to `src/`.

## State Architecture

Redux state is divided into two feature slices:

```text
Root state
├── tasks    -> array of task records
└── filters  -> search, status, priority, and sort state
```

### Tasks slice

The tasks slice provides:

| Action | Purpose |
| --- | --- |
| `addTask` | Creates a task with a generated ID and timestamps |
| `updateTask` | Replaces editable task fields |
| `updateStatus` | Changes one task's status |
| `removeTask` | Removes one task |

The `addTask` action uses Redux Toolkit's `nanoid` helper and prepares task data with trimmed title and description values.

### Filters slice

The filters slice provides actions for:

- Changing the search query
- Changing the status filter
- Changing the priority filter
- Changing the sort mode
- Clearing all filters

### Store and persistence

[`src/redux/store.ts`](./src/redux/store.ts) configures the Redux store and inferred `RootState` and `AppDispatch` types.

[`src/redux/rootReducer.ts`](./src/redux/rootReducer.ts) combines the task and filter reducers and wraps the state with `redux-persist`.

[`src/main.tsx`](./src/main.tsx) waits for persisted state rehydration through `PersistGate` before rendering the application.

## Task Data

```ts
type TTaskStatus = "pending" | "in-progress" | "done";
type TTaskPriority = "low" | "medium" | "high";

interface ITask {
  id: string;
  title: string;
  description: string;
  priority: TTaskPriority;
  status: TTaskStatus;
  createdAt: number;
  updatedAt: number;
}
```

All timestamps are Unix milliseconds. `createdAt` controls newest/oldest sorting, while task items display the time since `updatedAt`.

## Persistence

The persisted Redux key is `redux-store`.

- The `tasks` and `filters` reducers are whitelisted.
- State is stored in browser `localStorage`.
- Data remains on the current browser origin and profile.
- Data is not synchronized with a server or another device.
- Clearing site data or removing the `redux-store` key restores the initial empty state.

## Selectors

Memoized selectors provide derived task state:

| Selector | Purpose |
| --- | --- |
| `selectAllTasks` | Returns every stored task |
| `selectTotalCount` | Returns the total number of tasks |
| `selectTaskById` | Finds a task by ID |
| `selectTaskStatus` | Calculates total, status, and priority counts |
| `selectFilteredTasks` | Applies search, status, priority, and sorting |

The search lowercases the query, but the task title and description are not lowercased. Matching may therefore be case-sensitive even though the query itself is trimmed and lowercased.

Filtering happens before sorting. Sorting uses a copied array, so Redux state remains unchanged.

## Learning Exercises

Try these extensions:

1. Make task search fully case-insensitive.
2. Add validation to title and description fields.
3. Add priority sorting to the filters bar.
4. Show confirmation before deleting a task.
5. Fix task rendering to use task ID as the React list key.
6. Add middleware and observe state transitions in Redux DevTools.
7. Export the task state to JSON or import it back into the app.

## Troubleshooting

### Persisted data appears stale

Open browser developer tools and remove the `redux-store` key from Local Storage for the current origin. Reload the application.

### Tasks do not appear after creation

Check browser Redux state and confirm the active filters. A newly created task can be hidden by the search or a status/priority filter.

### State is reset after closing the browser

Persisted state uses browser storage for the current origin. Private browsing, browser settings, or clearing site data may remove it.

### TypeScript or build errors

Run:

```powershell
bun run lint
bun run build
```

The project does not currently define an automated test script.

## Repository Context

Continue to the API-backed [`redux-todo-client`](../redux-todo-client/README.md), or return to [`../README.md`](../README.md) for the complete learning repository overview.
