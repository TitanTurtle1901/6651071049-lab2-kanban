import { createContext } from 'react'
import type { Language, TranslationKey } from '../i18n'
import type { Status, Task, TaskInput } from '../types'

export type Theme = 'light' | 'dark'

export interface ThemeContextValue {
  theme: Theme
  toggleTheme: () => void
}

export interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string
}

export interface TaskContextValue {
  tasks: Task[]
  addTask: (input: TaskInput) => void
  updateTask: (task: Task) => void
  deleteTask: (id: string) => void
  setStatus: (id: string, status: Status) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
export const LanguageContext = createContext<LanguageContextValue | null>(null)
export const TaskContext = createContext<TaskContextValue | null>(null)
