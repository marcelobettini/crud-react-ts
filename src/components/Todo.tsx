import { useState } from "react"
import { HiOutlineTrash } from "react-icons/hi"
import type { iTodo } from "../types"
import styles from './Todo.module.css'
import { FirstLetterToUpper } from "../utils"

interface Props {
    todo: iTodo
    onDeleteToDo: (id: string) => void
    onStateChange: (id: string) => void
    onEditToDo: (id: string, newDescription: string) => void
}

export function Todo({ todo, onDeleteToDo, onStateChange,
    onEditToDo }: Props) {
    const [isEditing, setIsEditing] = useState(false)
    const [draft, setDraft] = useState(todo.description)

    const confirmEdit = () => {
        const trimed = draft.trim()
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
                    className={styles.editInput}
                    onBlur={confirmEdit}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === "Enter") confirmEdit()
                        if (e.key === "Escape") setIsEditing(false)
                    }
                    }
                    value={FirstLetterToUpper(draft)}

                /> :
                <h3
                    onDoubleClick={() => setIsEditing(true)}>
                    {todo.description}
                </h3>
            }
            <div className={styles.buttonsContainer}>
                <HiOutlineTrash onClick={() => { onDeleteToDo(todo.id) }} />

                <button onClick={() => { onStateChange(todo.id) }}
                    className={todo.isCompleted ? styles.completed : styles.pending}>
                    {todo.isCompleted ? 'Completa' : 'Pendiente'}
                </button>
            </div>
        </article>
    )
}