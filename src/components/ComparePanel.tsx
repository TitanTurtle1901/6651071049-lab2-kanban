import { useLanguage } from '../hooks/useLanguage'
import { formatDate } from '../dateUtils'
import Modal from './Modal'
import { PriorityBadge, StatusBadge } from './Badges'
import { iconBtn } from '../styles'
import type { ReactNode } from 'react'
import type { Task } from '../types'

interface ComparePanelProps {
  tasks: Task[]
  onRemove: (id: string) => void
  onClose: () => void
}

export default function ComparePanel({ tasks, onRemove, onClose }: ComparePanelProps) {
  const { lang, t } = useLanguage()
  const cell = 'border-t border-slate-200 px-3 py-3 align-top dark:border-slate-700'

  const rows: { label: string; render: (task: Task) => ReactNode }[] = [
    { label: t('colName'), render: (task) => <span className="font-semibold">{task.title}</span> },
    { label: t('colCategory'), render: (task) => task.category },
    { label: t('colPriority'), render: (task) => <PriorityBadge priority={task.priority} /> },
    { label: t('colStart'), render: (task) => formatDate(task.startDate, lang) },
    { label: t('colDue'), render: (task) => formatDate(task.dueDate, lang) },
    { label: t('colStatus'), render: (task) => <StatusBadge status={task.status} /> },
  ]

  return (
    <Modal title={t('compareTitle')} closeLabel={t('close')} onClose={onClose} wide>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 font-bold">{t('compareCriteria')}</th>
              {tasks.map((task, index) => (
                <th key={task.id} scope="col" className="px-3 py-2 font-bold">
                  <span className="flex items-center justify-between gap-2">
                    {t('compareTaskN', { n: index + 1 })}
                    <button type="button" className={iconBtn} aria-label={t('removeFromCompare', { title: task.title })} onClick={() => onRemove(task.id)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </button>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className={`${cell} font-medium text-slate-700 dark:text-slate-300`}>{row.label}</th>
                {tasks.map((task) => (
                  <td key={task.id} className={cell}>{row.render(task)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Modal>
  )
}
