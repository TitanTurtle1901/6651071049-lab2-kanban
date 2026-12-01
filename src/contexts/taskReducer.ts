import seed from '../data/tasks.json'
import { STATUSES, PRIORITIES } from '../types'
import type { Status, Task, TaskInput } from '../types'

export const STORAGE_KEY = 'studyflow-tasks'

export type TaskAction =
  | { type: 'add'; task: Task }
  | { type: 'update'; task: Task }
  | { type: 'delete'; id: string }
  | { type: 'setStatus'; id: string; status: Status }

export function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add':
      return [...state, action.task]
    case 'update':
      return state.map((task) => (task.id === action.task.id ? action.task : task))
    case 'delete':
      return state.filter((task) => task.id !== action.id)
    case 'setStatus':
      return state.map((task) => (task.id === action.id ? { ...task, status: action.status } : task))
  }
}

export function createTask(input: TaskInput): Task {
  return { ...input, id: crypto.randomUUID() }
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false
  }
  const o = value as Record<string, unknown>
  return (
    typeof o.id === 'string' &&
    typeof o.title === 'string' &&
    typeof o.description === 'string' &&
    typeof o.category === 'string' &&
    typeof o.startDate === 'string' &&
    typeof o.dueDate === 'string' &&
    STATUSES.includes(o.status as Status) &&
    PRIORITIES.includes(o.priority as Task['priority'])
  )
}

const SEED_TASKS = seed as Task[]

// Lần đầu mở web: dùng dữ liệu mẫu. Các lần sau: đọc lại từ localStorage.
export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw !== null) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.every(isTask)) {
        return parsed
      }
    }
  } catch {
    // dữ liệu hỏng thì quay về dữ liệu mẫu
  }
  return SEED_TASKS
}
