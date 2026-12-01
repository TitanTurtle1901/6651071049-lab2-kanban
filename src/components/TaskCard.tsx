import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { formatDate } from '../dateUtils'
import { truncateText } from '../utils'
import { iconBtn, inputClass } from '../styles'
import { PriorityBadge } from './Badges'
import { STATUSES } from '../types'
import type { Status, Task } from '../types'

interface TaskCardProps {
  task: Task
  selected: boolean
  onToggleSelect: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onStatusChange: (id: string, status: Status) => void
}

export default function TaskCard({ task, selected, onToggleSelect, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const { lang, t } = useLanguage()

  return (
    <article
      className={`rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-800 ${
        selected ? 'border-emerald-600 ring-2 ring-emerald-600/40' : 'border-slate-200 dark:border-slate-700'
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-emerald-700"
          checked={selected}
          onChange={() => onToggleSelect(task.id)}
          aria-label={t('selectForCompare', { title: task.title })}
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold leading-snug">
            <Link to={`/item/${task.id}`} className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
              {task.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{truncateText(task.description, 90)}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800 dark:bg-slate-700 dark:text-slate-100">
          {task.category}
        </span>
        <PriorityBadge priority={task.priority} />
      </div>

      <p className="mt-3 text-xs text-slate-700 dark:text-slate-300">
        {t('dueShort', { date: formatDate(task.dueDate, lang) })}
      </p>

      <div className="mt-3 flex items-center justify-between gap-2">
        <select
          className={`${inputClass} !w-auto !py-1.5`}
          value={task.status}
          aria-label={t('changeStatus', { title: task.title })}
          onChange={(event) => onStatusChange(task.id, event.target.value as Status)}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {t(`status_${status}`)}
            </option>
          ))}
        </select>
        <div className="flex shrink-0">
          <button type="button" className={iconBtn} aria-label={t('editAria', { title: task.title })} onClick={() => onEdit(task)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />
            </svg>
          </button>
          <button type="button" className={iconBtn} aria-label={t('deleteAria', { title: task.title })} onClick={() => onDelete(task)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
