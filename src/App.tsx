import { useState } from 'react'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import type { iTodo } from './types.ts'

export function App() {

  const [todos, setTodos] = useState<iTodo[]>([])

  const handleAddToDo = (newTodo: string) => {
    const newTask: iTodo = {
      id: crypto.randomUUID(),
      description: newTodo,
      isCompleted: false
    }
    setTodos((prev) => [...prev, newTask])
  }

  const handleDeleteToDo = (id: string) => {
    // const filteredToDo = todos.filter((todo: iTodo) => todo.id !== id)
    // setTodos(filteredToDo)

    setTodos((prev) => prev.filter((todo: iTodo) =>
      todo.id !== id))
  }

  const handleStateChange = (id: string) => {
    setTodos((prev) => prev.map((todo: iTodo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted }
        : todo))
  }

  const handleEditTodo = (id: string, newDescription: string) => {
    setTodos((prev) => prev.map((todo: iTodo) =>
      todo.id === id ? { ...todo, description: newDescription }
        : todo))
  }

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

