import type { FilterType } from '../types.ts'
import styles from './TodoFilter.module.css'

interface Props {
    filter: FilterType
    onFilterChange: (filter: FilterType) => void
}

const OPTIONS: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'completed', label: 'Completadas' },
    { value: 'pending', label: 'Pendientes' },
]

export function TodoFilter({ filter, onFilterChange }: Props) {
    return (
        <fieldset className={styles.filterGroup}>
            {OPTIONS.map(({ value, label }) => (
                <label key={value} className={styles.option}>
                    <input
                        type="radio"
                        name="filter"
                        value={value}
                        checked={filter === value}
                        onChange={() => onFilterChange(value)}
                    />
                    {label}
                </label>
            ))}
        </fieldset>
    )
}
