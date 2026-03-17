import type { iTodo } from "../types"
import styles from './Todo.module.css'
export function Todo({ todo }: { todo: iTodo }) {
    return (
        <article className={styles.todo}>
            <h3>{todo.description}</h3>
            <p>{todo.isCompleted}</p>
        </article>
    )
}