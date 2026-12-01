import { useCallback, useMemo, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { useTasks } from '../hooks/useTasks'
import { filterByDueRange } from '../taskFilters'
import KanbanColumn from '../components/KanbanColumn'
import DateFilter from '../components/DateFilter'
import TaskForm from '../components/TaskForm'
import ComparePanel from '../components/ComparePanel'
import Toast from '../components/Toast'
import { btnPrimary, btnSecondary } from '../styles'
import { STATUSES } from '../types'
import type { Task, TaskInput } from '../types'
import type { TranslationKey } from '../i18n'

type FormState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; task: Task }

export default function ListPage() {
  const { t } = useLanguage()
  const { tasks, addTask, updateTask, deleteTask, setStatus } = useTasks()

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [form, setForm] = useState<FormState>({ mode: 'closed' })
  const [compareOpen, setCompareOpen] = useState(false)
  const [toast, setToast] = useState<TranslationKey | null>(null)
  const closeToast = useCallback(() => setToast(null), [])

  // Nếu từ ngày > đến ngày thì báo lỗi và tạm bỏ qua bộ lọc ngày (tránh kết quả sai)
  const rangeInvalid = from !== '' && to !== '' && from > to
  const visibleTasks = useMemo(
    () => filterByDueRange(tasks, rangeInvalid ? '' : from, rangeInvalid ? '' : to),
    [tasks, from, to, rangeInvalid],
  )
  const filterActive = from !== '' || to !== ''
  const selectedTasks = tasks.filter((task) => selectedIds.includes(task.id))

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const removeFromCompare = (id: string) => {
    const remaining = selectedTasks.filter((task) => task.id !== id)
    setSelectedIds(remaining.map((task) => task.id))
    if (remaining.length < 2) {
      setCompareOpen(false)
    }
  }

  const handleSubmit = (data: TaskInput) => {
    if (form.mode === 'edit') {
      updateTask({ ...data, id: form.task.id })
      setToast('toastUpdated')
    } else {
      addTask(data)
      setToast('toastAdded')
    }
    setForm({ mode: 'closed' })
  }

  const handleDelete = (task: Task) => {
    if (window.confirm(t('confirmDelete', { title: task.title }))) {
      deleteTask(task.id)
      setSelectedIds((prev) => prev.filter((id) => id !== task.id))
      setToast('toastDeleted')
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{t('dashboardTitle')}</h1>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{t('dashboardSubtitle')}</p>
        </div>
        <button type="button" className={btnPrimary} onClick={() => setForm({ mode: 'create' })}>
          <span aria-hidden="true">+</span> {t('addTask')}
        </button>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <dt className="text-sm text-slate-700 dark:text-slate-300">{t('statTotal')}</dt>
          <dd className="mt-1 text-2xl font-bold">{tasks.length}</dd>
        </div>
        {STATUSES.map((status) => (
          <div key={status} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <dt className="text-sm text-slate-700 dark:text-slate-300">{t(`status_${status}`)}</dt>
            <dd className="mt-1 text-2xl font-bold">{tasks.filter((task) => task.status === status).length}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <DateFilter
          from={from}
          to={to}
          invalid={rangeInvalid}
          count={visibleTasks.length}
          total={tasks.length}
          onFromChange={setFrom}
          onToChange={setTo}
          onClear={() => {
            setFrom('')
            setTo('')
          }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-sm font-medium" aria-live="polite">
          {t('compareSelected', { count: selectedTasks.length })}
        </p>
        <button type="button" className={btnPrimary} disabled={selectedTasks.length < 2} onClick={() => setCompareOpen(true)}>
          {t('compareOpen')}
        </button>
        <button type="button" className={btnSecondary} disabled={selectedTasks.length === 0} onClick={() => setSelectedIds([])}>
          {t('clearSelection')}
        </button>
        {selectedTasks.length < 2 && <p className="text-sm text-slate-700 dark:text-slate-300">{t('compareNeedTwo')}</p>}
      </div>

     <div className="mt-6 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 min-[1025px]:grid-cols-3">
        {STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={visibleTasks.filter((task) => task.status === status)}
            emptyText={t(filterActive ? 'emptyFiltered' : 'emptyColumn')}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onEdit={(task) => setForm({ mode: 'edit', task })}
            onDelete={handleDelete}
            onStatusChange={setStatus}
          />
        ))}
      </div>

      {form.mode !== 'closed' && (
        <TaskForm task={form.mode === 'edit' ? form.task : undefined} onSubmit={handleSubmit} onClose={() => setForm({ mode: 'closed' })} />
      )}
      {compareOpen && selectedTasks.length >= 2 && (
        <ComparePanel tasks={selectedTasks} onRemove={removeFromCompare} onClose={() => setCompareOpen(false)} />
      )}
      {toast && <Toast message={t(toast)} closeLabel={t('closeToast')} onClose={closeToast} />}
    </main>
  )
}
