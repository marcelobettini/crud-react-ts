import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import { useTodos } from './hooks/useTodos.ts'

export function App() {
  const { todos, handleAddToDo, handleDeleteToDo, handleEditTodo, handleStateChange } = useTodos()
  return (
    <>
      <h1>LISTA DE TAREAS</h1>
      <TodoInput onAddToDo={handleAddToDo} />
      {todos.length ?
        todos.map((todo) => (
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

