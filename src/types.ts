export interface iTodo {
    id: string
    description: string
    isCompleted: boolean
}

export type FilterType = 'all' | 'completed' | 'pending'