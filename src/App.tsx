import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import { useTodos } from './hooks/useTodos.ts'
import { useThemeMode } from './hooks/useThemeMode.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import { TodoFilter } from './components/TodoFilter.tsx'
// import styles from './App.module.css'

export function App() {
  const { filter, filteredTodos, handleAddToDo, handleDeleteToDo, handleEditTodo, handleStateChange, handleFilterChange } = useTodos()
  const { theme, toggleTheme } = useThemeMode()

  return (
    <>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
        <h1>LISTA DE TAREAS</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: '2rem' }}>
        <TodoFilter filter={filter} onFilterChange={handleFilterChange} />
      </div>
      <TodoInput onAddToDo={handleAddToDo} />

      {filteredTodos.length ?
        filteredTodos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            onDeleteToDo={handleDeleteToDo}
            onStateChange={handleStateChange}
            onEditToDo={handleEditTodo} />
        )) :
        <p className='warning'>No hay tareas para mostrar</p>}
    </>
  )
}

