import type { iTodo } from "../types"
import { useLocalStorage } from "./useLocalStorage"

// Hook específico para la lista de tareas.
// Encapsula el estado y los handlers, de modo que App.tsx solo se ocupa
// de renderizar. Usa useLocalStorage internamente para que los todos
// persistan entre recargas — ejemplo de cómo un hook puede usar otro hook.

const STORAGE_KEY = "todos"

export function useTodos() {
    const [todos, setTodos] = useLocalStorage<iTodo[]>(STORAGE_KEY, []);

    const handleAddToDo = (newTodo: string) => {
        const newTask: iTodo = {
            id: crypto.randomUUID(),
            description: newTodo,
            isCompleted: false
        }
        const updatedTodos = [...todos, newTask]
        setTodos(updatedTodos)
    }
    const handleDeleteToDo = (id: string) => {
        // const filteredToDo = todos.filter((todo: iTodo) => todo.id !== id)
        // setTodos(filteredToDo)
        const updatedTodos = todos.filter((todo: iTodo) =>
            todo.id !== id)
        setTodos(updatedTodos)
    }
    const handleStateChange = (id: string) => {
        const updatedTodos = todos.map((todo: iTodo) =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted }
                : todo)
        setTodos(updatedTodos)
    }
    const handleEditTodo = (id: string, newDescription: string) => {
        const updatedTodos = todos.map((todo: iTodo) =>
            todo.id === id ? { ...todo, description: newDescription }
                : todo)
        setTodos(updatedTodos)
    }
    return { todos, handleAddToDo, handleDeleteToDo, handleEditTodo, handleStateChange }
}
