import { useLocalStorage } from './useLocalStorage.ts'
import type { iTodo } from '../types.ts'

// Hook específico para la lista de tareas.
// Encapsula el estado y los handlers, de modo que App.tsx solo se ocupa
// de renderizar. Usa useLocalStorage internamente para que los todos
// persistan entre recargas — ejemplo de cómo un hook puede usar otro hook.

const STORAGE_KEY = 'todos'

export function useTodos() {
  // useLocalStorage reemplaza al useState anterior. Recibe el tipo concreto
  // iTodo[] como parámetro genérico (T = iTodo[]), la clave de localStorage
  // y el valor inicial. Devuelve la misma tupla [valor, setter] que useState,
  // por lo que el resto del hook no necesita cambiar.
  const [todos, setTodos] = useLocalStorage<iTodo[]>(STORAGE_KEY, [])

  // Versión anterior con useState + localStorage inline (sin el hook):
  // const [todos, setTodos] = useState<iTodo[]>(() => {
  //   const item = localStorage.getItem(STORAGE_KEY)
  //   return item ? JSON.parse(item) as iTodo[] : []
  // })

  const handleAddTodo = (description: string) => {
    const newTodo: iTodo = {
      id: crypto.randomUUID(),
      description,
      isCompleted: false
    }
    // setTodos acepta función actualizadora: prev => nuevo valor.
    // useLocalStorage se encarga de sincronizar localStorage automáticamente.
    setTodos(prev => [...prev, newTodo])

    // Versión anterior (calculaba updatedTodos y llamaba a localStorage.setItem manualmente):
    // const updatedTodos = [...todos, newTodo]
    // setTodos(updatedTodos)
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleStateChange = (id: string) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ))

    // Versión anterior:
    // const updatedTodos = todos.map(todo =>
    //   todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    // )
    // setTodos(updatedTodos)
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))

    // Versión anterior:
    // const updatedTodos = todos.filter(todo => todo.id !== id)
    // setTodos(updatedTodos)
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  const handleEditTodo = (id: string, description: string) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, description } : todo
    ))

    // Versión anterior:
    // const updatedTodos = todos.map(todo =>
    //   todo.id === id ? { ...todo, description } : todo
    // )
    // setTodos(updatedTodos)
    // localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
  }

  // Devolvemos un objeto en vez de una tupla para que el consumidor pueda
  // desestructurar por nombre y no por posición: más legible y sin orden fijo.
  return { todos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo }
}
