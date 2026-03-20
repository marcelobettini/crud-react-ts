import { useState } from 'react'
import type { iTodo } from '../types.ts'

const STORAGE_KEY = 'todos'

export function useTodos() {
  const [todos, setTodos] = useState<iTodo[]>(() => {
    const item = localStorage.getItem(STORAGE_KEY)
    return item ? JSON.parse(item) as iTodo[] : []
  })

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
    const updatedTodos = todos.filter(todo => todo.id !== id)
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

  return { todos, handleAddTodo, handleStateChange, handleDeleteTodo, handleEditTodo }
}
