import { useLanguage } from '../hooks/useLanguage'
import { btnSecondary, inputClass } from '../styles'

interface DateFilterProps {
  from: string
  to: string
  invalid: boolean
  count: number
  total: number
  onFromChange: (value: string) => void
  onToChange: (value: string) => void
  onClear: () => void
}

export default function DateFilter({ from, to, invalid, count, total, onFromChange, onToChange, onClear }: DateFilterProps) {
  const { t } = useLanguage()
  const active = from !== '' || to !== ''

  return (
    <section aria-labelledby="filter-title" className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h2 id="filter-title" className="mb-3 text-sm font-bold">
        {t('filterTitle')}
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="filter-from" className="mb-1 block text-sm font-medium">
            {t('fromDate')}
          </label>
          <input id="filter-from" type="date" className={inputClass} value={from} max={to || undefined} onChange={(e) => onFromChange(e.target.value)} />
        </div>
        <div className="flex-1">
          <label htmlFor="filter-to" className="mb-1 block text-sm font-medium">
            {t('toDate')}
          </label>
          <input id="filter-to" type="date" className={inputClass} value={to} min={from || undefined} onChange={(e) => onToChange(e.target.value)} />
        </div>
        <button type="button" className={btnSecondary} onClick={onClear} disabled={!active}>
          {t('clearFilter')}
        </button>
      </div>
      {invalid && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700 dark:text-red-300">
          {t('filterInvalid')}
        </p>
      )}
      <p className="mt-3 text-sm text-slate-700 dark:text-slate-300" aria-live="polite">
        {t('filterResult', { count, total })}
      </p>
    </section>
  )
}
