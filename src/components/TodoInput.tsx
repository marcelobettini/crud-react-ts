import styles from './TodoInput.module.css'
import { useRef, useState, type SubmitEvent } from 'react'
interface Props {
    onAddTodo: (description: string) => void
}
export function TodoInput({ onAddTodo }: Props) {
    const inputRef = useRef<HTMLInputElement>(null)
    const [description, setDescription] = useState<string>("")
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        if (!description.trim()) return
        onAddTodo(description.trim())
        setDescription("")
        form.reset()
        inputRef.current?.focus()

    }
    return (
        <form className={styles.todoInputForm} onSubmit={handleSubmit}>
            <input
                autoFocus={true}
                name="description"
                placeholder="Nueva tarea"
                ref={inputRef}
                type="text"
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
