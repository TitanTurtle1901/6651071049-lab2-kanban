import { useContext } from 'react'
import { TaskContext } from '../contexts/contexts'

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) {
    throw new Error('useTasks phải được dùng bên trong TaskProvider')
  }
  return ctx
}
