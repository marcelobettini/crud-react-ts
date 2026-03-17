import type { iTodo } from "../types"
import { useState } from "react"
import { HiOutlineTrash } from "react-icons/hi2"
import styles from './Todo.module.css'
interface Props {
    todo: iTodo
    onStateChange: (id: string) => void
    onDeleteTodo: (id: string) => void
    onEditTodo: (id: string, description: string) => void
}
export function Todo({ todo, onStateChange, onDeleteTodo, onEditTodo }: Props) {
    const [isEditing, setIsEditing] = useState(false)
    const [draft, setDraft] = useState(todo.description)

    const confirmEdit = () => {
        const trimmed = draft.trim()
        if (trimmed && trimmed !== todo.description) onEditTodo(todo.id, trimmed)
        else setDraft(todo.description)
        setIsEditing(false)
    }

    return (
        <article className={styles.todo}>
            {isEditing
                ? <input
                    className={styles.editInput}
                    autoFocus
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    onBlur={confirmEdit}
                    onKeyDown={e => {
                        if (e.key === 'Enter') confirmEdit()
                        if (e.key === 'Escape') { setDraft(todo.description); setIsEditing(false) }
                    }}
                />
                : <h3 onDoubleClick={() => setIsEditing(true)} title="Doble click para editar">
                    {todo.description}
                  </h3>
            }
            <div className={styles.buttonsContainer}>
                <HiOutlineTrash title="Borrar tarea" onClick={() => onDeleteTodo(todo.id)} />
                <button
                    onClick={() => onStateChange(todo.id)}
                    className={todo.isCompleted ? styles.completed : styles.pending}
                    title="Cambiar estado">
                    {todo.isCompleted ? "Completado" : "Pendiente"}
                </button>
            </div>
        </article>
    )
}