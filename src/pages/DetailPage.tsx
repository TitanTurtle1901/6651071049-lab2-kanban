import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { useTasks } from '../hooks/useTasks'
import { formatDate } from '../dateUtils'
import { PriorityBadge, StatusBadge } from '../components/Badges'
import TaskForm from '../components/TaskForm'
import { btnPrimary, btnSecondary } from '../styles'
import type { TaskInput } from '../types'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { lang, t } = useLanguage()
  const { tasks, updateTask, deleteTask } = useTasks()
  const [editing, setEditing] = useState(false)

  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="text-2xl font-bold">{t('notFoundTitle')}</h1>
        <p className="mt-2 text-slate-700 dark:text-slate-300">{t('notFoundText')}</p>
        <Link to="/" className={`${btnPrimary} mt-6`}>
          {t('backToBoard')}
        </Link>
      </main>
    )
  }

  const handleSubmit = (data: TaskInput) => {
    updateTask({ ...data, id: task.id })
    setEditing(false)
  }

  const handleDelete = () => {
    if (window.confirm(t('confirmDelete', { title: task.title }))) {
      deleteTask(task.id)
      navigate('/')
    }
  }

  const box = 'rounded-xl bg-slate-100 p-4 dark:bg-slate-700/50'
  const term = 'text-sm text-slate-700 dark:text-slate-300'

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <Link to="/" className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
        <span aria-hidden="true">← </span>
        {t('backToBoard')}
      </Link>

      <article className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-8">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('detailTitle')}</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{task.title}</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
        </div>

        <h2 className="mt-6 text-sm font-bold">{t('colDescription')}</h2>
        <p className="mt-1 text-slate-800 dark:text-slate-200">{task.description || t('noDescription')}</p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className={box}>
            <dt className={term}>{t('colCategory')}</dt>
            <dd className="mt-1 font-semibold">{task.category}</dd>
          </div>
          <div className={box}>
            <dt className={term}>{t('colStatus')}</dt>
            <dd className="mt-1 font-semibold">{t(`status_${task.status}`)}</dd>
          </div>
          <div className={box}>
            <dt className={term}>{t('colStart')}</dt>
            <dd className="mt-1 font-semibold">{formatDate(task.startDate, lang)}</dd>
          </div>
          <div className={box}>
            <dt className={term}>{t('colDue')}</dt>
            <dd className="mt-1 font-semibold">{formatDate(task.dueDate, lang)}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-2">
          <button type="button" className={btnPrimary} onClick={() => setEditing(true)}>
            {t('edit')}
          </button>
          <button type="button" className={btnSecondary} onClick={handleDelete}>
            {t('delete')}
          </button>
        </div>
      </article>

      {editing && <TaskForm task={task} onSubmit={handleSubmit} onClose={() => setEditing(false)} />}
    </main>
  )
}
