# Redux Basic Concepts

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

A beginner-friendly React and Redux Toolkit counter project. This application demonstrates the core Redux data flow: a component dispatches an action, a slice reducer updates the store, and React Redux re-renders the subscribed component.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Available Commands](#available-commands)
- [Project Structure](#project-structure)
- [How Redux Works](#how-redux-works)
- [Core Files](#core-files)
- [TypeScript Redux Hooks](#typescript-redux-hooks)
- [Learning Exercises](#learning-exercises)
- [Troubleshooting](#troubleshooting)
- [Next Project](#next-project)

## Features

- Redux store configuration with `configureStore`
- Counter state managed by a Redux Toolkit slice
- Increment and decrement actions
- Increment by a payload value of `5`
- A guarded decrement that does not allow values below `0`
- Typed `RootState` and `AppDispatch` exports
- Typed Redux hooks for React components
- React Redux `Provider` integration
- Responsive UI built with React, Tailwind CSS, and shadcn-style components

## Technology Stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Language | TypeScript |
| State management | Redux Toolkit and React Redux |
| Build tool | Vite |
| Package manager | Bun |
| Styling | Tailwind CSS 4 |
| UI primitives | Radix UI and shadcn-style components |
| Icons | Lucide React |
| Font | Geist |

## Prerequisites

- [Bun](https://bun.sh/) 1.2 or newer
- [Git](https://git-scm.com/)

Check that Bun is available:

```powershell
bun --version
```

## Quick Start

From the repository root:

```powershell
cd basic-concepts
bun install
bun run dev
```

Vite prints the local development URL in the terminal, normally [http://localhost:5173](http://localhost:5173).

## Available Commands

Run all commands from the `basic-concepts` directory.

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Vite development server |
| `bun run build` | Run TypeScript project builds and generate the production `dist/` directory |
| `bun run lint` | Run ESLint across the project |
| `bun run preview` | Serve the production build locally |

Typical verification flow:

```powershell
bun run lint
bun run build
bun run preview
```

## Project Structure

```text
basic-concepts/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── ui/
│   │       └── button.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── redux/
│   │   ├── counter/
│   │   │   └── counterSlice.ts
│   │   ├── hooks.ts
│   │   └── store.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## How Redux Works

The counter follows this update cycle:

```text
Button click
    |
    v
useAppDispatch dispatches an action
    |
    v
counterSlice reducer receives the action
    |
    v
Redux creates the next state
    |
    v
useAppSelector reads the updated value
    |
    v
React re-renders the counter
```

The current counter behavior is:

| UI action | Redux action | State result |
| --- | --- | --- |
| Minus button | `decrement()` | Decreases the value unless it is already `0` |
| Plus button | `incrementByValue(5)` | Increases the value by `5` |
| Initial state | — | Starts with a value of `0` |

## Core Files

### Store

[`src/redux/store.ts`](./src/redux/store.ts) registers the counter reducer under the `counter` key.

```ts
const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
```

The store exports inferred types:

- `RootState` describes the complete Redux state shape.
- `AppDispatch` describes the dispatch function and its allowed actions.

### Slice

[`src/redux/counter/counterSlice.ts`](./src/redux/counter/counterSlice.ts) owns the counter state and reducer logic.

```ts
export const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByValue: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
    decrement: (state) => {
      if (state.value > 0) {
        state.value -= 1;
      }
    },
  },
});
```

Redux Toolkit uses Immer internally. Although the code appears to mutate `state.value`, it safely produces a new immutable state.

The `selectValue` selector reads state from a single source:

```ts
export const selectValue = (state: RootState) => state.counter.value;
```

### React Provider

[`src/main.tsx`](./src/main.tsx) places the Redux store above the application component tree:

```tsx
<Provider store={store}>
  <App />
</Provider>
```

### Component

[`src/App.tsx`](./src/App.tsx) reads and updates Redux state with the typed hooks.

```tsx
const value = useAppSelector(selectValue);
const dispatch = useAppDispatch();

dispatch(incrementByValue(5));
```

## TypeScript Redux Hooks

[`src/redux/hooks.ts`](./src/redux/hooks.ts) creates typed versions of React Redux hooks:

```ts
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

Use these hooks instead of the untyped `useDispatch` and `useSelector` exports. This provides component-level autocomplete and catches incorrect state paths or action payloads during development.

## Learning Exercises

Try these changes to understand the Redux concepts more deeply:

1. Add an `increment` button that dispatches `increment()` instead of adding `5`.
2. Create an `reset` action that returns the value to `0`, then connect the Reset button.
3. Increase or decrease the value by a custom payload entered by the user.
4. Change the decrement rule to allow negative values and observe the selector behavior.
5. Export a selector that returns whether the counter is at `0`.
6. Add a second slice for UI status and register it in the store.

## Troubleshooting

### Port already in use

Stop the current process with `Ctrl+C`. Vite will normally select another available port when restarted.

### Dependencies do not install

Run the install command inside this project directory:

```powershell
bun install
```

### TypeScript or build errors

Run each check separately to identify the first actionable error:

```powershell
bun run lint
bun run build
```

### `@/` import alias is unavailable

The alias is configured in [`vite.config.ts`](./vite.config.ts). Keep source imports consistent with the project structure and restart Vite if the alias is changed.

## Next Project

Continue with the todo projects or browse the repository overview in [`../README.md`](../README.md) to see feature-based Redux architecture, derived selectors, persistence, filtering, sorting, and more complete React integration.
