import { useEffect } from 'react'
import { iconBtn } from '../styles'

interface ToastProps {
  message: string
  closeLabel: string
  onClose: () => void
}

export default function Toast({ message, closeLabel, onClose }: ToastProps) {
  useEffect(() => {
    const id = setTimeout(onClose, 3000)
    return () => clearTimeout(id)
  }, [message, onClose])

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg bg-slate-900 py-2 pl-4 pr-2 text-sm text-white shadow-lg dark:bg-slate-100 dark:text-slate-900"
    >
      <span>{message}</span>
      <button type="button" className={`${iconBtn} !text-white hover:!bg-slate-700 dark:!text-slate-900 dark:hover:!bg-slate-300`} aria-label={closeLabel} onClick={onClose}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  )
}
