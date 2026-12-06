# Redux Todo Server

[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A REST API for the Redux todo client. It uses Express, Mongoose, MongoDB, Zod, and TypeScript to provide task CRUD operations, search, filtering, sorting, pagination, and aggregate statistics.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Quick Start](#quick-start)
- [Available Commands](#available-commands)
- [Project Structure](#project-structure)
- [API Base URL](#api-base-url)
- [API Endpoints](#api-endpoints)
- [Query Parameters](#query-parameters)
- [Request and Response Shapes](#request-and-response-shapes)
- [Database Model](#database-model)
- [Validation](#validation)
- [Postman Collection](#postman-collection)
- [Running With the Client](#running-with-the-client)
- [Troubleshooting](#troubleshooting)

## Features

- Create, read, update, and delete MongoDB tasks
- Paginate task results
- Search title and description fields
- Filter tasks by status or priority
- Sort by newest, oldest, or priority
- Return aggregate status and priority statistics
- Validate request bodies and list query parameters with Zod
- Serialize MongoDB task IDs and timestamps for API consumers
- Restrict CORS to a configured frontend origin
- Add basic HTTP security headers with Helmet

## Technology Stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js |
| Framework | Express 5 |
| Language | TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Validation | Zod |
| Security | Helmet |
| CORS | cors |
| Environment variables | dotenv |
| Package manager | Bun |
| Development runner | tsx |

## Prerequisites

- [Bun](https://bun.sh/) 1.2 or newer
- [MongoDB](https://www.mongodb.com/) or MongoDB Atlas
- [Git](https://git-scm.com/)

## Environment Setup

Copy the example environment file:

```powershell
cd redux-todo-server
Copy-Item .env.example .env
```

Update `.env` with the database and frontend values:

```dotenv
MONGODB_URL="mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority"
FRONTEND_URL="http://localhost:5173"
PORT=5000
```

Environment variables:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `MONGODB_URL` | No, but recommended | `mongodb://localhost:27017/redux_todo` | MongoDB connection string |
| `MONGODB_URI` | No | — | Alternate MongoDB connection variable |
| `FRONTEND_URL` | No | `http://localhost:5173` | Allowed browser origin |
| `PORT` | No | `3001` | API listen port |

The database connection checks `MONGODB_URL`, then `MONGODB_URI`, and finally the local MongoDB fallback.

Do not commit `.env` or database credentials.

## Quick Start

From the repository root:

```powershell
cd redux-todo-server
bun install
bun run dev
```

The default project configuration expects the server at:

```text
http://localhost:5000
```

The server starts listening only after a successful MongoDB connection.

## Available Commands

Run these commands from `redux-todo-server`.

| Command | Description |
| --- | --- |
| `bun run dev` | Watch and run `src/index.ts` with `tsx` |
| `bun run build` | Compile TypeScript to `dist/` |
| `bun run start` | Run the compiled `dist/index.js` server |

Typical production build workflow:

```powershell
bun run build
bun run start
```

## Project Structure

```text
redux-todo-server/
├── src/
│   ├── controllers/
│   │   └── tasks.controller.ts
│   ├── lib/
│   │   └── serialize.ts
│   ├── models/
│   │   └── task.model.ts
│   ├── routes/
│   │   └── tasks.router.ts
│   ├── schemas/
│   │   └── task.schema.ts
│   ├── db.ts
│   └── index.ts
├── redux-todo.postman_collection.json
├── .env.example
├── package.json
└── tsconfig.json
```

## API Base URL

The server mounts task routes at:

```text
/api/tasks
```

With the documented development port, the full base URL is:

```text
http://localhost:5000/api/tasks
```

There is currently no dedicated health-check or root route.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tasks/stats` | Return task totals by status and priority |
| `GET` | `/api/tasks` | List tasks with search, filtering, sorting, and pagination |
| `GET` | `/api/tasks/:id` | Get one task |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update one or more task fields |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Get statistics

```http
GET /api/tasks/stats
```

Example response:

```json
{
  "total": 3,
  "byStatus": {
    "pending": 1,
    "in-progress": 1,
    "done": 1
  },
  "byPriority": {
    "low": 1,
    "medium": 1,
    "high": 1
  }
}
```

### List tasks

```http
GET /api/tasks?query=&status=all&priority=all&sort=newest&page=1&limit=10
```

Example response:

```json
{
  "data": [
    {
      "id": "67ab123...",
      "title": "Fix login bug",
      "description": "Investigate mobile OAuth.",
      "status": "pending",
      "priority": "high",
      "createdAt": 1760000000000,
      "updatedAt": 1760000000000
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

### Get a task

```http
GET /api/tasks/:id
```

A missing task returns `404`:

```json
{
  "error": "Task not found"
}
```

### Create a task

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "Fix login bug",
  "description": "Investigate mobile OAuth.",
  "status": "pending",
  "priority": "high"
}
```

Returns `201` and the serialized task.

### Update a task

```http
PATCH /api/tasks/:id
Content-Type: application/json

{
  "status": "in-progress",
  "priority": "medium"
}
```

Partial updates are supported. The endpoint returns `404` when the ID does not exist.

### Delete a task

```http
DELETE /api/tasks/:id
```

Successful deletion returns `204 No Content`. Missing tasks return `404`.

## Query Parameters

| Parameter | Values | Default | Description |
| --- | --- | --- | --- |
| `query` | String | `""` | Case-insensitive search in title and description |
| `status` | `all`, `pending`, `in-progress`, `done` | `all` | Status filter |
| `priority` | `all`, `low`, `medium`, `high` | `all` | Priority filter |
| `sort` | `newest`, `oldest`, `priority` | `newest` | Result ordering |
| `page` | Integer >= 1 | `1` | Page number |
| `limit` | Integer 1–100 | `10` | Items per page |

Priority sorting uses this order:

```text
high -> medium -> low
```

Invalid query values or invalid pagination parameters return `400`.

## Request and Response Shapes

### Task model

```ts
interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  createdAt: number;
  updatedAt: number;
}
```

MongoDB `_id` values are converted to string `id` fields. Mongoose timestamps are converted from `Date` values to Unix milliseconds.

### Create defaults

```text
description = ""
status = "pending"
priority = "medium"
```

### Validation errors

Invalid JSON or Zod validation failures return `400`. Zod validation errors are returned using:

```json
{
  "error": {}
}
```

The object contains a flattened Zod error structure produced by `safeParse().error.flatten()`.

## Database Model

The Mongoose model is defined in [`src/models/task.model.ts`](./src/models/task.model.ts).

```ts
const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "in-progress", "done"],
      default: "pending",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
  },
  { timestamps: true },
);
```

Mongoose manages `createdAt` and `updatedAt` automatically.

## Validation

Zod schemas are defined in [`src/schemas/task.schema.ts`](./src/schemas/task.schema.ts).

Create validation:

- `title`: string, minimum 1 character, maximum 255 characters
- `description`: string, maximum 2000 characters
- `status`: allowed status enum
- `priority`: allowed priority enum

Update validation:

- Every supported field is optional
- The title must contain at least 1 character
- The title and description maximums apply
- Unknown fields are allowed or removed by Zod's default object behavior

## Postman Collection

The included [`redux-todo.postman_collection.json`](./redux-todo.postman_collection.json) provides ready-made requests for:

- Task statistics
- Task listing
- Status and priority filtering
- Search
- Priority sorting
- Create, get, update, and delete operations
- Basic not-found behavior

Set the collection variable `baseUrl` to:

```text
http://localhost:5000/api
```

Create a task first, then use the collection-generated `taskId` variable for get, update, and delete requests.

## Running With the Client

Start MongoDB and the API:

```powershell
cd redux-todo-server
bun install
bun run dev
```

In a separate terminal, start the client:

```powershell
cd redux-todo-client
bun install
bun run dev
```

The client should use:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Set `FRONTEND_URL=http://localhost:5173` on the server unless the Vite origin differs.

## Troubleshooting

### MongoDB connection fails

Check `MONGODB_URL`, database credentials, MongoDB network access, and Atlas IP allow-list settings.

### CORS requests are blocked

Set `FRONTEND_URL` to the exact frontend origin, including protocol and port.

### The server starts on another port

Set `PORT=5000` in `.env` or update the client's `VITE_API_URL` to match the actual port.

### Task lookup fails

Use a valid 24-character MongoDB ObjectId. Invalid ObjectId strings may cause Mongoose lookup errors.

### A build fails

Run the TypeScript compiler directly:

```powershell
bun run build
```

This project does not currently define an automated test or lint script.

## Repository Context

The server powers the [`redux-todo-client`](../redux-todo-client/README.md). For the browser-only Redux implementation, see [`redux-todo-local`](../redux-todo-local/README.md), or return to [`../README.md`](../README.md).
