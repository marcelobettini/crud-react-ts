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

Single-page React 19 todo app with TypeScript, Vite, and CSS Modules. No routing, no backend — state is persisted in localStorage.

**State management:** State and CRUD logic live in `src/hooks/useTodos.ts`. `App.tsx` consumes the hook and only handles rendering (lift-state-up pattern via custom hook).

**Data model** (`src/types.ts`):
```typescript
interface iTodo {
  id: string          // crypto.randomUUID()
  description: string
  isCompleted: boolean
}
```

**Custom hooks** (`src/hooks/`):
- `useTodos.ts` — owns the `iTodo[]` state and the four handlers (`handleAddTodo`, `handleStateChange`, `handleDeleteTodo`, `handleEditTodo`). Uses `useLocalStorage` internally.
- `useLocalStorage.ts` — generic hook `useLocalStorage<T>(key, initialValue)` that mirrors the `useState` API but syncs to localStorage on every write. Intended for reuse across features (todos, theme, etc.).

**Component responsibilities:**
- `App.tsx` — consumes `useTodos`, passes handlers as props to child components
- `TodoInput.tsx` — controlled form for creating todos; validates non-empty input
- `Todo.tsx` — individual item; supports inline edit (double-click), delete, and completion toggle via checkbox
- `TodoList.tsx` — currently a TODO placeholder (empty component)

**Styling:** CSS Modules per component (`*.module.css`). Global styles in `src/index.css`.

## Key Config Details

- React Compiler is enabled (Babel preset in `vite.config.ts`) — avoid manually memoizing with `useMemo`/`useCallback` unless profiling shows a need.
- TypeScript strict mode + `noUnusedLocals`/`noUnusedParameters` are enforced — unused variables will fail `pnpm build`.
- ESLint uses flat config format (ESLint 9, `eslint.config.js`).
