// ─────────────────────────────────────────────
// HELPERS.JS
// Funciones puras de utilidad: fechas, puntos, recurrencia.
// Sin estado, sin React. 100% lógica de negocio.
// ─────────────────────────────────────────────

import { DAY_KEYS } from '../config/constants.js'

// ── Fechas ────────────────────────────────────
export const todayKey = () =>
  new Date().toISOString().split('T')[0]

export const addDays = (dateStr, n) => {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

export const weekStart = (d = new Date()) => {
  const x = new Date(d)
  x.setDate(x.getDate() - x.getDay())
  return x.toISOString().split('T')[0]
}

// ── Recurrencia ───────────────────────────────
// Determina si una tarea aparece en una fecha dada
export const taskAppearsOn = (task, dateStr) => {
  if (!task.startDate || dateStr < task.startDate) return false

  const dayKey = DAY_KEYS[new Date(dateStr + 'T12:00:00').getDay()]

  switch (task.recurrence) {
    case 'none':
      return task.startDate === dateStr

    case 'daily':
      return true

    case 'monthly':
      return (
        new Date(task.startDate + 'T12:00:00').getDate() ===
        new Date(dateStr + 'T12:00:00').getDate()
      )

    case 'weekly':
    case 'custom':
      return (task.recDays || []).includes(dayKey)

    default:
      return false
  }
}

// ── Puntos ────────────────────────────────────
// Calcula puntos de una tarea según categoría, prioridad y perfil
export const calcPoints = (task, categories, profile = {}) => {
  const cat = categories.find((c) => c.id === task.catId)
  if (!cat) return 0

  const multiplier =
    task.priority === 'alta'
      ? profile.highPriorityMultiplier || 1.5
      : 1

  return Math.round(cat.pts * multiplier)
}

// ── Niveles ───────────────────────────────────
// Devuelve el nivel actual dado un total de puntos
export const getCurrentLevel = (totalPoints, levels) => {
  const sorted = [...levels].sort((a, b) => b.min - a.min)
  return sorted.find((l) => totalPoints >= l.min) || levels[0]
}

// Devuelve info del siguiente nivel (para la barra de progreso)
export const getNextLevel = (totalPoints, levels) => {
  const sorted    = [...levels].sort((a, b) => a.min - b.min)
  const current   = getCurrentLevel(totalPoints, levels)
  const currentIdx= sorted.findIndex((l) => l.id === current.id)
  const next      = sorted[currentIdx + 1]

  if (!next) return null

  return {
    level:     next,
    pct:       Math.min(((totalPoints - current.min) / (next.min - current.min)) * 100, 100),
    remaining: next.min - totalPoints,
  }
}

// ── Formato ───────────────────────────────────
// Tiempo relativo: "hace 2h", "hace 3d"
export const timeAgo = (isoString) => {
  const diff = Date.now() - new Date(isoString).getTime()
  const h    = Math.floor(diff / 3_600_000)
  if (h < 1)  return 'hace <1h'
  if (h < 24) return `hace ${h}h`
  return `hace ${Math.floor(h / 24)}d`
}

// Etiqueta corta de recurrencia para mostrar en tarjetas
export const recurrenceLabel = (task, daysFull) => {
  const { DAY_KEYS: keys } = { DAY_KEYS }
  if (task.recurrence === 'daily')   return 'diaria'
  if (task.recurrence === 'monthly') return 'mensual'
  if (task.recurrence === 'weekly' || task.recurrence === 'custom') {
    return (task.recDays || [])
      .map((k) => daysFull[DAY_KEYS.indexOf(k)])
      .join('/')
  }
  return null
}
