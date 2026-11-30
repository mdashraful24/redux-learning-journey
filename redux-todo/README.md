# Redux Todo

A browser-based task manager built with React, TypeScript, and Redux Toolkit. Create and update tasks, track their status and priority, search and filter the task list, and keep your data between visits with browser `localStorage` persistence.

## Features

- **Task management:** Create, edit, and delete tasks.
- **Workflow status:** Track tasks as `Pending`, `In Progress`, or `Done`; update a task's status directly from its action menu or while editing it.
- **Priority levels:** Assign `Low`, `Medium`, or `High` priority.
- **Search:** Find tasks by title or description. The query is trimmed and lowercased before matching.
- **Filtering:** Narrow the list by status and/or priority, or show all tasks for either field.
- **Sorting:** Order matching tasks by creation time, newest or oldest first.
- **Task statistics:** See overall task totals, counts by status, and counts by priority.
- **Persistence:** Task and filter state is saved in browser local storage and restored when the app is opened again in the same browser.
- **Feedback:** Toast notifications confirm task creation, updates, status changes, and deletion.
- **Responsive interface:** The layout adapts to smaller screens and uses accessible dialog, menu, and selection primitives.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed. The repository includes a `bun.lock` lockfile and the commands below use Bun.

### Install and run

From this directory, install the dependencies and start the Vite development server:

```bash
bun install
bun run dev
```

Open the local URL printed by Vite in your browser (normally `http://localhost:5173`).

### Available commands

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server. |
| `bun run build` | Type-check the TypeScript project and create a production build. |
| `bun run preview` | Serve the production build locally; run `bun run build` first. |
| `bun run lint` | Run ESLint across the project. |

The production build is written to `dist/`.

## Using the App

1. Select **New Task** to open the task form.
2. Enter a title and, optionally, a description. Choose a status and priority, then select **Create task**.
3. Use the task's action menu to change its status, edit its details, or delete it.
4. Search by title or description, then combine status and priority filters as needed.
5. Choose **Newest first** or **Oldest first** to change the order of the matching tasks.
6. Select **Clear** to reset the search, filters, and sort order to their defaults.

Tasks display their current status, priority, and relative time since their most recent update. Completed tasks are visually distinguished in the list. The statistics summarize all saved tasks and do not change when the list is filtered.

### Default filter settings

- Search query: empty
- Status: all
- Priority: all
- Sort: newest first

## Task Data

Each task is represented by the following fields:

| Field | Description |
| --- | --- |
| `id` | Unique identifier generated when the task is created. |
| `title` | Task title; surrounding whitespace is trimmed when saved. |
| `description` | Optional task details; surrounding whitespace is trimmed when saved. |
| `status` | One of `pending`, `in-progress`, or `done`. New tasks default to `pending`. |
| `priority` | One of `low`, `medium`, or `high`. New tasks default to `medium`. |
| `createdAt` | Creation time stored as a Unix timestamp in milliseconds. |
| `updatedAt` | Most recent edit or status-change time, also in milliseconds. |

The list sort uses `createdAt`; the relative timestamp shown on each task uses `updatedAt`.

## State and Application Architecture

Redux state is divided into two feature slices:

- **Tasks** contain the task records and reducers for creating, editing, changing status, and removing tasks.
- **Filters** contain the search query, status filter, priority filter, and sort mode.

The task selectors derive the statistics and the visible list from those slices. Filtering is applied by status and priority, followed by a search across each task's title and description. The query is trimmed and lowercased, but task text is not normalized, so matching is currently case-sensitive. Sorting is then applied to the matching tasks without mutating the stored task array.

`redux-persist` wraps the combined reducer and stores the `tasks` and `filters` slices in `localStorage`. The app waits for persisted state to rehydrate before rendering the main interface. Data is specific to the current browser profile and origin; it is not synchronized to a server or another device.

### Project layout

```text
src/
├── App.tsx                         # Main page and task-dialog coordination
├── main.tsx                        # React entry point, Redux Provider, persistence gate
├── components/
│   ├── filters/
│   │   ├── FiltersBar.tsx          # Search, status/priority filters, sorting, reset
│   │   └── TaskFilters.tsx         # Standalone status-filter component (not mounted by App)
│   ├── tasks/
│   │   ├── TaskFormDialog.tsx      # Create and edit form
│   │   ├── TaskItem.tsx            # Task details and action menu
│   │   ├── TaskList.tsx            # Filtered list and empty states
│   │   ├── TaskStats.tsx           # Overall counts
│   │   └── PriorityBadge.tsx       # Priority indicator
│   └── ui/                         # Reusable UI primitives
├── lib/
│   └── utils.ts                    # Shared class-name utility
└── redux/
    ├── hooks.ts                    # Typed Redux hooks
    ├── rootReducer.ts              # Combined reducers and persistence configuration
    ├── store.ts                    # Store configuration and inferred types
    ├── features/
    │   ├── tasks/                  # Task types, reducers, selectors, and defaults
    │   └── filters/                # Filter types, reducers, and selectors
    └── middlewares/
        └── logger.middleware.ts    # Logger middleware (not registered in the store)
```

The project uses the `@/` alias for imports from `src/`.

## Technology Stack

- **React 19** and **TypeScript**
- **Vite** for development and production builds
- **Redux Toolkit** and **React Redux** for application state
- **redux-persist** for browser storage persistence
- **Tailwind CSS** with the Vite plugin for styling
- **Radix UI-based components** and shadcn-style UI primitives
- **React Hook Form** for task-form state
- **Sonner** for toast notifications
- **Lucide React** for icons
- **date-fns** for relative task timestamps

## Data and Validation Notes

- Tasks and filter preferences are stored locally in the browser. Clearing the app's local storage removes this saved state.
- There is no backend, account system, or cross-device synchronization.
- Search currently lowercases the query but not task text, so it is case-sensitive.
- The task form currently uses React Hook Form but does not connect a schema-based validation resolver. The task types describe the expected data shape, but they do not provide runtime validation.
- `package.json` does not currently define a test script.

## Learning Focus

This project is suitable for exploring:

- Organizing Redux Toolkit state by feature
- Modeling application data with TypeScript
- Using memoized selectors for derived state
- Separating persistent application state from component-local dialog state
- Persisting Redux state in the browser
- Building reusable React UI components and combining search, filters, and sorting
