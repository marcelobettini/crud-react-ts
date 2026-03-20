# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Uses `pnpm` as the package manager.

```bash
pnpm dev        # Start dev server (Vite HMR)
pnpm build      # Type-check + production build (tsc -b && vite build)
pnpm lint       # Run ESLint
pnpm preview    # Preview production build
```

No test runner is configured.

## Architecture

Single-page React 19 todo app with TypeScript, Vite, and CSS Modules. No routing, no backend — state is in-memory only.

**State management:** All state lives in `App.tsx` via `useState`. The four handlers (`handleAddTodo`, `handleStateChange`, `handleDeleteTodo`, `handleEditTodo`) are defined there and passed as props to child components (lift-state-up pattern).

**Data model** (`src/types.ts`):
```typescript
interface iTodo {
  id: string          // crypto.randomUUID()
  description: string
  isCompleted: boolean
}
```

**Component responsibilities:**
- `App.tsx` — owns the `iTodo[]` state and all CRUD logic
- `TodoInput.tsx` — controlled form for creating todos; validates non-empty input
- `Todo.tsx` — individual item; supports inline edit (double-click), delete, and completion toggle via checkbox
- `TodoList.tsx` — currently a TODO placeholder (empty component)

**Styling:** CSS Modules per component (`*.module.css`). Global styles in `src/index.css`.

## Key Config Details

- React Compiler is enabled (Babel preset in `vite.config.ts`) — avoid manually memoizing with `useMemo`/`useCallback` unless profiling shows a need.
- TypeScript strict mode + `noUnusedLocals`/`noUnusedParameters` are enforced — unused variables will fail `pnpm build`.
- ESLint uses flat config format (ESLint 9, `eslint.config.js`).
