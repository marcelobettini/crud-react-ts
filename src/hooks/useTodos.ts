import { useState } from "react"
import type { iTodo } from "../types"

const STORAGE_KEY = "todos"

export function useTodos() {
    const [todos, setTodos] = useState<iTodo[]>(() => {
        const item = window.localStorage.getItem(STORAGE_KEY)
        return item ? JSON.parse(item) : []
    })

    const handleAddToDo = (newTodo: string) => {
        const newTask: iTodo = {
            id: crypto.randomUUID(),
            description: newTodo,
            isCompleted: false
        }
        const updatedTodos = [...todos, newTask]
        setTodos(updatedTodos)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
    }
    const handleDeleteToDo = (id: string) => {
        // const filteredToDo = todos.filter((todo: iTodo) => todo.id !== id)
        // setTodos(filteredToDo)
        const updatedTodos = todos.filter((todo: iTodo) =>
            todo.id !== id)
        setTodos(updatedTodos)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
    }
    const handleStateChange = (id: string) => {
        const updatedTodos = todos.map((todo: iTodo) =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted }
                : todo)
        setTodos(updatedTodos)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
    }
    const handleEditTodo = (id: string, newDescription: string) => {
        const updatedTodos = todos.map((todo: iTodo) =>
            todo.id === id ? { ...todo, description: newDescription }
                : todo)
        setTodos(updatedTodos)
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTodos))
    }
    return { todos, handleAddToDo, handleDeleteToDo, handleEditTodo, handleStateChange }
}
