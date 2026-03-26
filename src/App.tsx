import { useTodos } from './hooks/useTodos.ts'
import { useTheme } from './hooks/useTheme.ts'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import { TodoFilter } from './components/TodoFilter.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import styles from './App.module.css'

export function App() {
  const { filter, filteredTodos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo, handleFilterChange } = useTodos()
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <header className={styles.header}>
        <h1>LISTA DE TAREAS</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <div className={styles.controls}>
        <TodoInput onAddTodo={handleAddTodo} />
        <TodoFilter filter={filter} onFilterChange={handleFilterChange} />
      </div>

      {filteredTodos.length ?

        filteredTodos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            onStateChange={handleStateChange}
            onDeleteTodo={handleDeleteTodo}
            onEditTodo={handleEditTodo} />
        ))
        :
        <p className='warning'>No hay tareas para mostrar</p>}
    </>
  )
}
