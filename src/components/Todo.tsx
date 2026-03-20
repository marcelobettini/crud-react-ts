import type { iTodo } from "../types"
import styles from './Todo.module.css'
import { useState } from "react"

interface Props {
    todo: iTodo
    onDeleteToDo: (id: string) => void
    onStateChange: (id: string) => void
    onEditToDo: (id: string, newDescription: string) => void
}

export function Todo({ todo, onDeleteToDo, onStateChange, 
    onEditToDo }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.description);

    const confirmEdit = () => {
        const trimed = draft.trim();
        if (trimed && trimed !== todo.description) {
            onEditToDo(todo.id, trimed)
        }
        setIsEditing(false)
    }

    return (
        <article className={styles.todo}>
            {isEditing ?
                <input
                    autoFocus
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={confirmEdit}
                    onKeyDown={e => {
                        if (e.key === "Enter") confirmEdit()
                        if (e.key === "Escape") setIsEditing(false)
                    }
                    } /> :
                <h3
                    onDoubleClick={() => setIsEditing(true)}>
                    {todo.description}
                </h3>
            }
            <p>{todo.isCompleted}</p>
            <button onClick={() => { onDeleteToDo(todo.id) }}>
                Eliminar
            </button>
            <button onClick={() => { onStateChange(todo.id) }}
                style={{ backgroundColor: todo.isCompleted ? 'green' : 'red' }}>
                {todo.isCompleted ? 'Completa' : 'Pendiente'}
            </button>
        </article>
    )
}