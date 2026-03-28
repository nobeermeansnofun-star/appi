// ─────────────────────────────────────────────
// Actividad.jsx — Historial y estadísticas
// ─────────────────────────────────────────────

import { useState } from 'react'
import { weekStart, addDays, calcPoints, timeAgo } from '../../utils/helpers.js'

export default function Actividad({ tasks, cats, streak, onBack }) {
  const [period, setPeriod] = useState('semana')
  const ws   = weekStart()
  const days7 = Array.from({ length: 7 }, (_, i) => addDays(ws, i))

  const history = tasks
    .flatMap((t) =>
      Object.entries(t.completions || {}).map(([date, ts]) => ({ ...t, date, ts: ts || date }))
    )
    .filter((t) => period === 'semana' ? t.date >= ws && t.date <= addDays(ws, 6) : true)
    .sort((a, b) => new Date(b.ts) - new Date(a.ts))
    .slice(0, 40)

  const weekPts = days7.reduce((sum, dk) =>
    sum + tasks.filter((t) => t.completions?.[dk]).reduce((a, t) => a + calcPoints(t, cats, {}), 0), 0
  )

  return (
    <div style={{ paddingBottom: 24 }}>
      <div className="back-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-title">Actividad</span>
      </div>

      {/* Toggle semana / todo */}
      <div className="period-toggle">
        {[['semana', 'Esta semana'], ['todo', 'Todo']].map(([k, l]) => (
          <button key={k} onClick={() => setPeriod(k)} className={`period-btn ${period === k ? 'active' : ''}`}>{l}</button>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 20 }}>
        {[
          { l: 'Completadas', v: history.length,    col: 'var(--c-blue)'   },
          { l: 'Pts semana',  v: weekPts,            col: 'var(--c-accent)' },
          { l: 'Racha',       v: `${streak}d`,       col: 'var(--c-red)'    },
        ].map((s) => (
          <div key={s.l} className="stat-card">
            <div className="stat-value" style={{ color: s.col }}>{s.v}</div>
            <div className="stat-label">{s.l.toUpperCase()}</div>
          </div>
        ))}
      </div>

      <div className="section-label">HISTORIAL</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {history.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            Sin actividad en este período.
          </div>
        )}
        {history.map((t, i) => {
          const cat  = cats.find((c) => c.id === t.catId)
          const earn = calcPoints(t, cats, {})
          return (
            <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--c-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ color: 'var(--c-bg)', fontSize: 14, fontWeight: 800 }}>✓</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--c-text)', marginBottom: 2 }}>{t.text}</div>
                <div style={{ fontSize: 12, color: 'var(--c-gray)' }}>{cat?.emoji} {cat?.name} · {timeAgo(t.ts)}</div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-accent)' }}>+{earn}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
