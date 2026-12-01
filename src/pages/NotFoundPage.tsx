import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage'
import { btnPrimary } from '../styles'

export default function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">
        {t('notFoundTitle')}
      </h1>

      <p className="mt-2 text-slate-700 dark:text-slate-300">
        {t('notFoundText')}
      </p>

      <Link to="/" className={`${btnPrimary} mt-6`}>
        {t('backToBoard')}
      </Link>
    </main>
  )
}