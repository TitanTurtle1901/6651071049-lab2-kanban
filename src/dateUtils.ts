import type { Language } from './i18n'

// Chuyển "YYYY-MM-DD" thành ngày hiển thị theo ngôn ngữ (không dùng new Date(string) để tránh lệch múi giờ)
export function formatDate(iso: string, lang: Language): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) {
    return iso
  }
  const date = new Date(year, month - 1, day)
  if (lang === 'vi') {
    return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date)
  }
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(date)
}
