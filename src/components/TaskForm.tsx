import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import Modal from './Modal'
import { btnPrimary, btnSecondary, inputClass } from '../styles'
import { PRIORITIES, STATUSES } from '../types'
import type { Priority, Status, Task, TaskInput } from '../types'
import type { TranslationKey } from '../i18n'

interface TaskFormProps {
  task?: Task
  onSubmit: (data: TaskInput) => void
  onClose: () => void
}

type Errors = Partial<Record<'title' | 'category' | 'startDate' | 'dueDate', TranslationKey>>

export default function TaskForm({ task, onSubmit, onClose }: TaskFormProps) {
  const { t } = useLanguage()
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [category, setCategory] = useState(task?.category ?? '')
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium')
  const [status, setStatus] = useState<Status>(task?.status ?? 'todo')
  const [startDate, setStartDate] = useState(task?.startDate ?? '')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [errors, setErrors] = useState<Errors>({})

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next: Errors = {}
    if (title.trim() === '') {
      next.title = 'errTitleRequired'
    }
    if (category.trim() === '') {
      next.category = 'errCategoryRequired'
    }
    if (startDate === '') {
      next.startDate = 'errStartRequired'
    }
    if (dueDate === '') {
      next.dueDate = 'errDueRequired'
    } else if (startDate !== '' && dueDate < startDate) {
      next.dueDate = 'errDateOrder'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      return
    }
    onSubmit({ title: title.trim(), description: description.trim(), category: category.trim(), priority, status, startDate, dueDate })
  }

  const label = 'mb-1 block text-sm font-medium'
  const errorText = 'mt-1 text-sm text-red-700 dark:text-red-300'

  return (
    <Modal title={t(task ? 'formEditTitle' : 'formCreateTitle')} closeLabel={t('close')} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="f-title" className={label}>{t('colName')}</label>
          <input id="f-title" className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={errors.title !== undefined} aria-describedby={errors.title ? 'f-title-err' : undefined} />
          {errors.title && <p id="f-title-err" className={errorText}>{t(errors.title)}</p>}
        </div>
        <div>
          <label htmlFor="f-desc" className={label}>{t('colDescription')}</label>
          <textarea id="f-desc" rows={3} className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label htmlFor="f-cat" className={label}>{t('colCategory')}</label>
          <input id="f-cat" className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)} aria-invalid={errors.category !== undefined} aria-describedby={errors.category ? 'f-cat-err' : undefined} />
          {errors.category && <p id="f-cat-err" className={errorText}>{t(errors.category)}</p>}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="f-priority" className={label}>{t('colPriority')}</label>
            <select id="f-priority" className={inputClass} value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{t(`priority_${p}`)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-status" className={label}>{t('colStatus')}</label>
            <select id="f-status" className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as Status)}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{t(`status_${s}`)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-start" className={label}>{t('colStart')}</label>
            <input id="f-start" type="date" className={inputClass} value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-invalid={errors.startDate !== undefined} aria-describedby={errors.startDate ? 'f-start-err' : undefined} />
            {errors.startDate && <p id="f-start-err" className={errorText}>{t(errors.startDate)}</p>}
          </div>
          <div>
            <label htmlFor="f-due" className={label}>{t('colDue')}</label>
            <input id="f-due" type="date" className={inputClass} value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-invalid={errors.dueDate !== undefined} aria-describedby={errors.dueDate ? 'f-due-err' : undefined} />
            {errors.dueDate && <p id="f-due-err" className={errorText}>{t(errors.dueDate)}</p>}
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" className={btnSecondary} onClick={onClose}>{t('cancel')}</button>
          <button type="submit" className={btnPrimary}>{t('save')}</button>
        </div>
      </form>
    </Modal>
  )
}
