# Redux Learning Journey

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Bun](https://img.shields.io/badge/Bun-1.2+-FBF0DF?logo=bun&logoColor=black)](https://bun.sh/)

A practical repository for learning React, Redux Toolkit, RTK Query, local persistence, and full-stack todo application architecture.

The repository progresses from a typed counter to browser-persisted Redux state and then to an API-backed Express and MongoDB application.

## Table of Contents

- [Projects](#projects)
- [Learning Path](#learning-path)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Repository Structure](#repository-structure)
- [Architecture Overview](#architecture-overview)
- [Commands](#commands)
- [Environment Configuration](#environment-configuration)
- [Development Notes](#development-notes)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Projects

| Project | Type | Main Learning Focus |
| --- | --- | --- |
| [`basic-concepts`](./basic-concepts/) | React + Redux client | Store setup, slices, actions, reducers, typed hooks, and selectors |
| [`redux-todo-local`](./redux-todo-local/) | React + Redux client | Feature slices, derived state, filtering, sorting, browser persistence |
| [`redux-todo-client`](./redux-todo-client/) | React + RTK Query client | API cache state, server-side filtering, pagination, and routing |
| [`redux-todo-server`](./redux-todo-server/) | Express + MongoDB API | REST routes, Mongoose models, Zod validation, and aggregation |

### Basic Concepts

An introductory counter application that demonstrates the core Redux data flow:

```text
Component -> dispatch(action) -> reducer -> Redux state -> React re-render
```

See [`basic-concepts/README.md`](./basic-concepts/README.md).

### Local Todo

A complete browser-only todo application with Redux-managed tasks and filters.

It uses `redux-persist` to save tasks and filter preferences under the `redux-store` localStorage key.

See [`redux-todo-local/README.md`](./redux-todo-local/README.md).

### Todo Client

A React client that consumes the Express API through RTK Query.

It combines Redux filter state with server-side searching, filtering, sorting, pagination, and task detail routes.

See [`redux-todo-client/README.md`](./redux-todo-client/README.md).

### Todo Server

An Express and MongoDB REST API for creating, listing, updating, and deleting tasks.

The server also exposes task statistics and validates request data with Zod.

See [`redux-todo-server/README.md`](./redux-todo-server/README.md).

## Learning Path

The recommended order is:

1. **Basic concepts** - learn the Redux store, slice, action, reducer, and typed hook model.
2. **Local todo** - split application state into features and derive filtered, sorted, and aggregate views.
3. **Todo server** - add MongoDB persistence and REST API validation.
4. **Todo client** - replace local state management with RTK Query API state and server-backed operations.

```text
Redux fundamentals
        |
        v
Feature slices and persistence
        |
        v
REST API with MongoDB
        |
        v
RTK Query client integration
```

## Technology Stack

| Area | Technologies |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Redux | Redux Toolkit, React Redux |
| API state | RTK Query |
| Persistence | redux-persist |
| Routing | React Router |
| Forms | React Hook Form |
| Validation | Zod |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI and shadcn-style components |
| Notifications | Sonner |
| Dates | date-fns |
| Icons | Lucide React |
| Client build | Vite |
| Server framework | Express 5 |
| Database | MongoDB and Mongoose |
| Package manager | Bun |

## Prerequisites

Install:

- [Git](https://git-scm.com/)
- [Bun](https://bun.sh/) 1.2 or newer
- [MongoDB](https://www.mongodb.com/) or MongoDB Atlas for the full-stack projects

Verify Bun:

```powershell
bun --version
git --version
```

Each project maintains its own `bun.lock` and `package.json`. There is no root package workspace.

## Quick Start

Clone the repository:

```powershell
git clone https://github.com/mdashraful24/redux-learning-journey.git
cd redux-learning-journey
```

Stop the current Vite or server process before starting another project.

### Run the counter

```powershell
cd basic-concepts
bun install
bun run dev
```

### Run the browser-only todo

```powershell
cd redux-todo-local
bun install
bun run dev
```

### Run the API and client

Start the API in the first terminal:

```powershell
cd redux-todo-server
bun install
Copy-Item .env.example .env
bun run dev
```

Configure the MongoDB connection and CORS origin in `.env`, then start the client in a second terminal:

```powershell
cd redux-todo-client
bun install
bun run dev
```

The normal development ports are:

| Application | URL |
| --- | --- |
| Vite projects | `http://localhost:5173` |
| Express API | `http://localhost:5000` |

Vite may select another port if `5173` is unavailable.

## Repository Structure

```text
redux-learning-journey/
├── README.md
├── basic-concepts/
│   ├── src/
│   │   ├── redux/
│   │   └── components/
│   └── README.md
├── redux-todo-local/
│   ├── src/
│   │   ├── redux/
│   │   └── components/
│   └── README.md
├── redux-todo-client/
│   ├── src/
│   │   ├── redux/
│   │   ├── components/
│   │   └── pages/
│   └── README.md
└── redux-todo-server/
    ├── src/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   └── schemas/
    └── README.md
```

## Architecture Overview

### Redux counter

The counter is the simplest state example:

- `configureStore` creates the store.
- `createSlice` owns the counter state and actions.
- Typed hooks read state and dispatch actions.
- Components subscribe through React Redux.

### Local todo

The local todo application separates state into feature slices:

```text
Root state
├── tasks    -> task records and mutations
└── filters  -> query, status, priority, and sort
```

Selected state is derived with Redux Toolkit selectors. `redux-persist` stores both slices in browser `localStorage`.

### Full-stack todo

The full-stack architecture divides server state from local UI state:

```text
React UI
   |
   +--> Redux filters slice
   |
   +--> RTK Query --> Express API --> MongoDB
                          |
                          +--> Zod validation
                          +--> Mongoose model
```

RTK Query owns API loading, caching, mutations, and invalidation. The filters slice owns list controls. The Express server owns MongoDB operations and response serialization.

## Commands

Commands for all Vite projects:

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server |
| `bun run build` | Type-check and create a production build |
| `bun run lint` | Run ESLint |
| `bun run preview` | Preview the production build |

Server commands:

| Command | Description |
| --- | --- |
| `bun run dev` | Run the server with `tsx` watch mode |
| `bun run build` | Compile TypeScript to `dist/` |
| `bun run start` | Run the compiled server |

Run commands inside the project directory. A typical client check is:

```powershell
bun run lint
bun run build
```

## Environment Configuration

The API client uses `VITE_API_URL`:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Place it in `redux-todo-client/.env.local`.

The server uses values documented in [`redux-todo-server/.env.example`](./redux-todo-server/.env.example):

```dotenv
MONGODB_URL="mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority"
FRONTEND_URL="http://localhost:5173"
PORT=5000
```

Restart Vite or the server after changing environment values.

Do not commit database credentials or real `.env` files.

## Development Notes

### Redux conventions

- Use `configureStore` instead of manually creating a store.
- Keep shared state in Redux feature slices.
- Keep temporary dialog and form interaction state in React where appropriate.
- Use typed `RootState` and `AppDispatch` hooks.
- Export selector functions for derived state.
- Copy arrays before sorting them.
- Use Redux Toolkit immutable update behavior instead of mutating state directly.

### Shared task model

Across the todo projects, a task contains:

```text
id
title
description
status: pending | in-progress | done
priority: low | medium | high
createdAt
updatedAt
```

The local project stores JavaScript timestamps as milliseconds. The server stores Mongoose `Date` values and serializes them to millisecond timestamps.

### Current implementation status

- The counter and local todo projects are complete browser applications.
- The local todo supports persisted tasks, filters, sorting, statistics, editing, status changes, and deletion.
- The API server supports CRUD, search, filters, sorting, pagination, and statistics.
- The API client supports the task list, create/edit dialogs, filters, pagination, and detail route.
- The API client's task status and delete menu actions are currently placeholders.
- The API client's task statistics card is currently a static placeholder and is not yet connected to `/api/tasks/stats`.

## Troubleshooting

### Vite port is already in use

Stop the running process with `Ctrl+C`. Vite will continue on another port if available; restart the API client with a matching port only if CORS is restricted.

### Dependencies do not install

Run `bun install` inside the project you intend to use. This repository does not provide a shared root install.

### The API client cannot reach the server

Verify:

- The Express server is running.
- `VITE_API_URL` includes `/api`.
- `FRONTEND_URL` matches the Vite origin.
- MongoDB connected successfully.

### Persisted local state appears stale

Open browser developer tools, inspect Local Storage for the current origin, and remove the `redux-store` key.

### MongoDB connection fails

Verify `MONGODB_URL`, MongoDB credentials, network access, and Atlas IP allow-list settings.

### TypeScript or build errors

Run the smallest relevant check:

```powershell
bun run lint
bun run build
```

No automated test script is currently defined across the projects.

## Contributing

Before submitting a change:

1. Create a focused branch.
2. Keep changes within the relevant project.
3. Follow existing TypeScript and Redux patterns.
4. Use typed Redux hooks and selector functions.
5. Run `bun run lint` and `bun run build` in affected client projects.
6. Build the server with `bun run build`.
7. Document behavior changes in the relevant project README.

Useful contributions include tests, validation improvements, accessibility improvements, API error handling, pagination fixes, and clearer Redux examples.

## License

No license file is currently included in this repository. All rights remain with the repository owner unless a license is added.
