export interface iTodo {
    id: string
    description: string
    isCompleted: boolean
}

export type Theme = 'light' | 'dark';

export type FilterType = 'all' | 'pending' | 'completed' | "urgente"