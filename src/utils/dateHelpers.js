export function formatDueDate(dateStr) {
  if (!dateStr) return ''

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const due = new Date(dateStr + 'T00:00:00')
  due.setHours(0, 0, 0, 0)

  const diffTime = due - today
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return 'Atrasado'
  if (diffDays === 0) return 'Hoy'
  if (diffDays === 1) return 'Mañana'
  if (diffDays <= 7) return `En ${diffDays} días`

  return due.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
}

export function getDateClass(dateStr) {
  const label = formatDueDate(dateStr)
  if (label === 'Hoy' || label === 'Atrasado') return 'urgent'
  if (label === 'Mañana') return 'warning'
  return ''
}

export function getDatePrefix(dateStr) {
  const label = formatDueDate(dateStr)
  if (label === 'Hoy') return '⚠ '
  if (label === 'Mañana') return '◷ '
  return ''
}

export function isUrgent(dateStr) {
  const label = formatDueDate(dateStr)
  return label === 'Hoy' || label === 'Atrasado'
}

export function todayStr() {
  return new Date().toISOString().split('T')[0]
}
