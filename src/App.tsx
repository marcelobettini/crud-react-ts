import { useState } from 'react'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import type { iTodo } from './types.ts'

export function App() {
  const [todos, setTodos] = useState<iTodo[]>([])

  return (
    <>
      <h1>LISTA DE TAREAS</h1>
      <TodoInput setTodos={setTodos} />
      {todos.length ?
        todos.map((todo) => (
          <Todo key={todo.id} todo={todo} />
        )) :
        <p className='warning'>No hay tareas para mostrar</p>}
    </>
  )
}

