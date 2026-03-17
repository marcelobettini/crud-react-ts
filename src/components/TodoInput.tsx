import styles from './TodoInput.module.css'
import { useState, type SubmitEvent } from 'react'
interface Props {
    onAddTodo: (description: string) => void
}
export function TodoInput({ onAddTodo }: Props) {
    const [description, setDescription] = useState<string>("")
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        if (!description.trim()) return
        onAddTodo(description.trim())
        setDescription("")
        form.reset()
    }
    return (
        <form className={styles.todoInputForm} onSubmit={handleSubmit}>
            <input
                autoFocus={true}
                type="text"
                placeholder="Nueva tarea"
                name="description"
                onChange={(e) => setDescription(e.target.value)} />
            <button
                type="submit"
                disabled={!description.trim()}
            >
                Agregar
            </button>
        </form>
    )
}
