import { useLanguage } from '../hooks/useLanguage'
import TaskCard from './TaskCard'
import type { Status, Task } from '../types'

interface KanbanColumnProps {
  status: Status
  tasks: Task[]
  emptyText: string
  selectedIds: string[]
  onToggleSelect: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onStatusChange: (id: string, status: Status) => void
}

const DOT: Record<Status, string> = {
  todo: 'bg-slate-500',
  inprogress: 'bg-sky-600',
  done: 'bg-emerald-600',
}

export default function KanbanColumn({ status, tasks, emptyText, selectedIds, ...handlers }: KanbanColumnProps) {
  const { t } = useLanguage()

  return (
    <section
      aria-labelledby={`col-${status}`}
      className="min-w-0 rounded-2xl bg-slate-100 p-3 dark:bg-slate-800/60"
    >
      <h2 id={`col-${status}`} className="mb-3 flex items-center gap-2 px-1 text-sm font-bold uppercase tracking-wide">
        <span className={`h-2.5 w-2.5 rounded-full ${DOT[status]}`} aria-hidden="true" />
        {t(`status_${status}`)}
        <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
          {tasks.length}
        </span>
      </h2>
      {tasks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-sm text-slate-700 dark:border-slate-600 dark:text-slate-300">
          {emptyText}
        </p>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              selected={selectedIds.includes(task.id)}
              onToggleSelect={handlers.onToggleSelect}
              onEdit={handlers.onEdit}
              onDelete={handlers.onDelete}
              onStatusChange={handlers.onStatusChange}
            />
          ))}
        </div>
      )}
    </section>
  )
}
