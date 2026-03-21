import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage.ts'
import { type FilterType, type iTodo } from '../types.ts'

// Hook específico para la lista de tareas.
// Encapsula el estado y los handlers, de modo que App.tsx solo se ocupa
// de renderizar. Usa useLocalStorage internamente para que los todos
// persistan entre recargas — ejemplo de cómo un hook puede usar otro hook.

const STORAGE_KEY = 'todos'

export function useTodos() {

  const [todos, setTodos] = useLocalStorage<iTodo[]>(STORAGE_KEY, [])
  const [filter, setFilter] = useState<FilterType>('all')
  const filteredTodos = filter === 'all' ?
    todos
    :
    todos.filter(todo => todo.isCompleted === (filter === 'completed'))
  const handleAddTodo = (description: string) => {
    const newTodo: iTodo = {
      id: crypto.randomUUID(),
      description,
      isCompleted: false
    }

    setTodos(prev => [...prev, newTodo])
  }

  const handleStateChange = (id: string) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ))
  }

  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const handleEditTodo = (id: string, description: string) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, description } : todo
    ))
  }


  const handleFilterChange = (newFilter: FilterType) => setFilter(newFilter)

  return { filter, filteredTodos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo, handleFilterChange }
}
