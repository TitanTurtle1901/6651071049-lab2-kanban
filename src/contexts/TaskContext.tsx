import { useCallback, useEffect, useMemo, useReducer } from 'react'
import type { ReactNode } from 'react'
import { TaskContext } from './contexts'
import { STORAGE_KEY, createTask, loadTasks, taskReducer } from './taskReducer'
import type { Status, Task, TaskInput } from '../types'

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(taskReducer, undefined, loadTasks)

  // Mỗi khi danh sách đổi (thêm/sửa/xóa) thì lưu lại vào localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [tasks])

  const addTask = useCallback((input: TaskInput) => {
    dispatch({ type: 'add', task: createTask(input) })
  }, [])
  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'update', task })
  }, [])
  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'delete', id })
  }, [])
  const setStatus = useCallback((id: string, status: Status) => {
    dispatch({ type: 'setStatus', id, status })
  }, [])

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, deleteTask, setStatus }),
    [tasks, addTask, updateTask, deleteTask, setStatus],
  )
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
