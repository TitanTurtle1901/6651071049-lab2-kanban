import { useLanguage } from '../hooks/useLanguage'
import type { Priority, Status } from '../types'

const PRIORITY_CLASS: Record<Priority, string> = {
  high: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
  medium: 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-100',
  low: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100',
}

const STATUS_CLASS: Record<Status, string> = {
  todo: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100',
  inprogress: 'bg-sky-100 text-sky-900 dark:bg-sky-900/50 dark:text-sky-100',
  done: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100',
}

const base = 'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold'

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { t } = useLanguage()
  return <span className={`${base} ${PRIORITY_CLASS[priority]}`}>{t(`priority_${priority}`)}</span>
}

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useLanguage()
  return <span className={`${base} ${STATUS_CLASS[status]}`}>{t(`status_${status}`)}</span>
}
