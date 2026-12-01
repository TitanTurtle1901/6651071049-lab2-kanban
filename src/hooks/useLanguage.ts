import { useContext } from 'react'
import { LanguageContext } from '../contexts/contexts'

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage phải được dùng bên trong LanguageProvider')
  }
  return ctx
}
