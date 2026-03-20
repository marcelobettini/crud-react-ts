import { useTodos } from './hooks/useTodos.ts'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'

export function App() {
  const { todos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo } = useTodos()

  return (
    <>
      <h1>LISTA DE TAREAS</h1>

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

