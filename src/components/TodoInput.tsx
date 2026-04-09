import styles from './TodoInput.module.css'
import { useState, type SubmitEvent } from 'react'

interface Props {
    onAddToDo: (newTodo: string) => void
}

export function TodoInput({ onAddToDo }: Props) {
    const [description, setDescription] = useState<string>("")

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        if (!description.trim()) return
        onAddToDo(description.trim())
        setDescription("")
        form.reset()
    }

    return (
        <form className={styles.todoInputForm}
            onSubmit={handleSubmit}>
            <input
                autoFocus={true}
                name="description"
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Nueva tarea"
                type="text"
            />
            <button
                type="submit"
                disabled={!description.trim()}
            >
                Agregar
            </button>
        </form>
    )
}

