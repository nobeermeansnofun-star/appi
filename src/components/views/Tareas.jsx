// ─────────────────────────────────────────────
// Tareas.jsx — Lista completa de tareas
// ─────────────────────────────────────────────

import { useState } from 'react'
import { todayKey, taskAppearsOn, calcPoints } from '../../utils/helpers.js'
import { DAY_KEYS, DAY_FULL } from '../../config/constants.js'

export default function Tareas({ tasks, cats, onToggle, onEdit, onDel, profile }) {
  const [filter, setFilter] = useState('todas')
  const dk = todayKey()

  const shown = tasks.filter((t) => {
    if (filter === 'hoy')    return taskAppearsOn(t, dk)
    if (filter === 'diaria') return t.recurrence === 'daily'
    return true
  })

  const recLabel = (t) => {
    if (t.recurrence === 'daily')   return 'diaria'
    if (t.recurrence === 'monthly') return 'mensual'
    if (t.recurrence === 'weekly' || t.recurrence === 'custom')
      return (t.recDays || []).map((k) => DAY_FULL[DAY_KEYS.indexOf(k)]).join('/')
    return null
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      <h2 className="section-title">Tareas</h2>

      {/* Filtros */}
      <div className="scroll-x" style={{ gap: 6, marginBottom: 16 }}>
        {[['todas', 'Todas'], ['hoy', 'Hoy'], ['diaria', 'Diarias']].map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} className={`pill ${filter === k ? 'active' : ''}`}>
            {l}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {shown.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">○</div>
            Sin tareas.
          </div>
        )}

        {shown.map((t) => {
          const isDone = !!t.completions?.[dk]
          const earn   = calcPoints(t, cats, profile)
          const cat    = cats.find((c) => c.id === t.catId)
          const rl     = recLabel(t)

          return (
            <div key={t.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, opacity: isDone ? 0.55 : 1 }}>

              <div className={`checkbox ${isDone ? 'checked' : ''}`} onClick={() => onToggle(t.id, dk)}>
                {isDone && <span style={{ color: 'var(--c-bg)', fontSize: 14, fontWeight: 800 }}>✓</span>}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: isDone ? 'var(--c-gray)' : 'var(--c-text)', textDecoration: isDone ? 'line-through' : 'none', marginBottom: 2 }}>
                  {t.text}
                </div>
                <div style={{ fontSize: 12, color: 'var(--c-grayDim)' }}>
                  {cat?.emoji} {cat?.name}{rl ? ` · ${rl}` : ''}
                </div>
              </div>

              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-accent)', flexShrink: 0 }}>+{earn}</span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flexShrink: 0 }}>
                <button onClick={() => onEdit(t)} style={{ background: 'none', border: 'none', color: 'var(--c-grayDim)', cursor: 'pointer', fontSize: 15, lineHeight: 1, padding: 2, fontFamily: 'inherit' }}>✎</button>
                <button onClick={() => onDel(t.id)} style={{ background: 'none', border: 'none', color: 'var(--c-grayDim)', cursor: 'pointer', fontSize: 18, lineHeight: 1, padding: 2, fontFamily: 'inherit' }}>×</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
