import type { Task } from './types'

// Lọc theo ngày hết hạn. Ngày dạng ISO nên so sánh chuỗi cho kết quả đúng.
export function filterByDueRange(tasks: Task[], from: string, to: string): Task[] {
  return tasks.filter((task) => {
    if (from !== '' && task.dueDate < from) {
      return false
    }
    if (to !== '' && task.dueDate > to) {
      return false
    }
    return true
  })
}
