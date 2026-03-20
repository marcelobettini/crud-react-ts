import { useState } from 'react'
import { Todo } from './components/Todo.tsx'
import { TodoInput } from './components/TodoInput.tsx'
import type { iTodo } from './types.ts'


const STORAGE_KEY = 'todos'

export function App() {
  const [todos, setTodos] = useState<iTodo[]>(() => {
    const item = localStorage.getItem(STORAGE_KEY)
    return item ? JSON.parse(item) as iTodo[] : []
  })

  //React recomienda que las funciones que modifican el estado no se pasen al componente hijo, sino que se creen funciones específicas para cada acción y se pasen esas funciones al hijo. Esto ayuda a mantener el estado y la lógica de la aplicación más organizados y fáciles de entender. Estas funciones se llaman custom events o eventos personalizados. En este caso, se crea una función handleAddTodo que recibe la descripción de la tarea y crea un nuevo objeto de tarea con un id único, la descripción y el estado de completado en false. Luego, esta función se pasa al componente TodoInput como una prop llamada onAddTodo. De esta manera, el componente hijo puede llamar a esta función para agregar una nueva tarea sin tener que preocuparse por cómo se maneja el estado en el componente padre.
  const handleAddTodo = (description: string) => {
    const newTodo: iTodo = {
      id: crypto.randomUUID(),
      description,
      isCompleted: false
    }
    const updatedTodos = [...todos, newTodo]
    setTodos(updatedTodos)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleStateChange = (id: string) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    )
    setTodos(updatedTodos)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleDeleteTodo = (id: string) => {
    const updatedTodos: iTodo[] = todos.filter(todo => todo.id !== id)
    setTodos(updatedTodos)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleEditTodo = (id: string, description: string) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, description } : todo
    )
    setTodos(updatedTodos)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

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

