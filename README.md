# Redux Learning Journey

A collection of practical React and Redux Toolkit projects built while learning modern Redux patterns.

## Projects

### [Basic Concepts](./basic-concepts)

A focused counter example demonstrating:

- Redux Toolkit store configuration
- Typed Redux hooks
- Slices, actions, and state reducers
- Selecting state with `useAppSelector`
- Dispatching updates with `useAppDispatch`

### [Redux Todo](./redux-todo)

A local task manager that demonstrates a feature-based Redux architecture:

- Creating, editing, completing, and deleting tasks
- Status and priority management
- Search, filtering, sorting, and task statistics
- Typed selectors and state slices
- Form validation with React Hook Form and Zod
- Dialogs and notifications with Radix UI and Sonner

## Tech Stack

- React 19
- Redux Toolkit
- React Redux
- TypeScript
- Vite
- Tailwind CSS
- Bun
- shadcn/ui and Radix UI

## Getting Started

Requirements:

- [Bun](https://bun.sh/) 1.2 or newer
- Node.js is not required for Bun-based scripts

Each project is independent. Run one of the apps with:

```bash
cd basic-concepts
bun install
bun run dev
```

Or:

```bash
cd redux-todo
bun install
bun run dev
```

Vite prints the local development URL in the terminal.

## Available Commands

Run these commands from inside either project directory:

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server |
| `bun run build` | Type-check and create a production build |
| `bun run lint` | Run ESLint |
| `bun run preview` | Preview the production build locally |

## Repository Structure

```text
redux-learning-journey/
├── basic-concepts/
│   └── src/
│       ├── components/ui/
│       └── redux/
│           └── counter/
└── redux-todo/
    └── src/
        ├── components/
        │   ├── filters/
        │   ├── tasks/
        │   └── ui/
        └── redux/
            └── features/
                ├── filters/
                └── tasks/
```
