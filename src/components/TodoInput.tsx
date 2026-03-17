import type { iTodo } from '../types'
import styles from './TodoInput.module.css'
import React, { useState, type Dispatch, type SubmitEvent } from 'react'
interface Props {
    setTodos: Dispatch<React.SetStateAction<iTodo[]>>
}
export function TodoInput({ setTodos }: Props) {
    const [description, setDescription] = useState<string>("")
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        if (!description.trim()) return
        setTodos((prev: iTodo[]) => [...prev, {
            id: crypto.randomUUID(),
            description: description.trim(),
            isCompleted: false
        }])
        setDescription("")
        form.reset()
    }
    return (
        <form className={styles.todoInputForm} onSubmit={handleSubmit}>
            <input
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
