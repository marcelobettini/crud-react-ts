import { useTodos } from './hooks/useTodos.ts'
import { useTheme } from './hooks/useTheme.ts'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import styles from './App.module.css'

export function App() {
  const { todos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo } = useTodos()
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <header className={styles.header}>
        <h1>LISTA DE TAREAS</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      {/* Aquí ya no pasamos el setter al componente hijo sino el custom event que definimos arriba. Cuando en el componente hijo se dispara el evento onAddTodo, se llama a la función handleAddTodo en el componente padre. Esto simplifica el componente hijo que ya no necesita saber cómo se maneja el estado en el componente padre. */}

      <TodoInput onAddTodo={handleAddTodo} />
      {todos.length ?
        todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            onStateChange={handleStateChange}
            onDeleteTodo={handleDeleteTodo}
            onEditTodo={handleEditTodo} />
        )) :
        <p className='warning'>No hay tareas para mostrar</p>}
    </>
  )
}

