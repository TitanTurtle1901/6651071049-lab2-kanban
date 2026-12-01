export type Status = 'todo' | 'inprogress' | 'done'
export type Priority = 'low' | 'medium' | 'high'

export const STATUSES: Status[] = ['todo', 'inprogress', 'done']
export const PRIORITIES: Priority[] = ['low', 'medium', 'high']

// Ngày lưu dạng ISO "YYYY-MM-DD" để so sánh chuỗi luôn đúng thứ tự thời gian
export interface Task {
  id: string
  title: string
  description: string
  category: string
  priority: Priority
  status: Status
  startDate: string
  dueDate: string
}

export type TaskInput = Omit<Task, 'id'>
