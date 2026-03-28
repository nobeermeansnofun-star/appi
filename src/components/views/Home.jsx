// ─────────────────────────────────────────────
// Home.jsx — Vista principal / dashboard
// ─────────────────────────────────────────────

import { useState } from 'react'
import SlideComplete from '../ui/SlideComplete.jsx'
import { todayKey, taskAppearsOn, calcPoints, getCurrentLevel, getNextLevel } from '../../utils/helpers.js'

export default function Home({ tasks, cats, points, totalEarned, streak, rewards, levels, profile, onToggle, onAdd }) {
  const dk        = todayKey()
  const todayAll  = tasks.filter((t) => taskAppearsOn(t, dk))
  const todayDone = todayAll.filter((t) => t.completions?.[dk]).length
  const pct       = todayAll.length ? Math.round((todayDone / todayAll.length) * 100) : 0
  const [active, setActive] = useState(null)

  const lvl     = getCurrentLevel(totalEarned, levels)
  const nextInfo= getNextLevel(totalEarned, levels)
  const near    = rewards.filter((r) => r.cost > points).sort((a, b) => a.cost - b.cost).slice(0, 3)

  return (
    <div style={{ paddingBottom: 24 }}>

      {/* ── HERO CARD ── */}
      <div className="hero-card" style={{ marginBottom: 16 }}>
        <div className="hero-circle-1" />
        <div className="hero-circle-2" />
        <div className="hero-label">Esta semana · {profile.name}</div>
        <div className="hero-label" style={{ marginBottom: 2 }}>{lvl.name}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
          <span className="hero-pts">{points.toLocaleString()}</span>
          <span className="hero-pts-unit">pts</span>
        </div>
        {nextInfo && (
          <div style={{ marginTop: 10 }}>
            <div style={{ height: 4, borderRadius: 2, background: 'rgba(0,0,0,0.15)', overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: 2, background: 'rgba(0,0,0,0.35)', width: `${nextInfo.pct}%` }} />
            </div>
            <div style={{ fontSize: 10, color: 'rgba(0,0,0,0.4)', marginTop: 3 }}>
              {nextInfo.remaining} pts para "{nextInfo.level.name}"
            </div>
          </div>
        )}
      </div>

      {/* ── STATS ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 16 }}>
        {[
          { l: 'Completadas', v: todayDone,               sub: `de ${todayAll.length}` },
          { l: 'Total',       v: totalEarned.toLocaleString(), sub: 'pts ganados'      },
          { l: 'Racha',       v: `${streak}d`,            sub: '🔥'                   },
        ].map((s) => (
          <div key={s.l} className="stat-card">
            <div className="stat-value">{s.v}</div>
            <div className="stat-label">{s.l.toUpperCase()}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── TAREAS DE HOY ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--c-text)' }}>Tareas de hoy</span>
        <span style={{ fontSize: 13, color: 'var(--c-accent)', fontWeight: 600 }}>{pct}%</span>
      </div>

      <div className="progress-track" style={{ marginBottom: 14 }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
        {todayAll.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">○</div>
            Sin tareas hoy. Tocá + para agregar.
          </div>
        )}

        {todayAll.map((t) => {
          const isDone   = !!t.completions?.[dk]
          const isActive = active === t.id && !isDone
          const earn     = calcPoints(t, cats, profile)
          const cat      = cats.find((c) => c.id === t.catId)

          return (
            <div key={t.id}>
              {/* Tarjeta tarea */}
              <div
                onClick={() => !isDone && setActive(active === t.id ? null : t.id)}
                style={{
                  background:   isActive ? 'var(--c-surface2)' : 'var(--c-surface)',
                  border:       `1px solid ${isActive ? 'var(--c-accent)' : 'var(--c-border)'}`,
                  borderRadius: isActive ? '14px 14px 0 0' : 14,
                  padding:      '14px 16px',
                  display:      'flex', alignItems: 'center', gap: 12,
                  cursor:       isDone ? 'default' : 'pointer',
                  opacity:      isDone ? 0.5 : 1,
                  transition:   'all .15s',
                }}>

                <div className={`checkbox ${isDone ? 'checked' : ''}`}>
                  {isDone && <span style={{ color: 'var(--c-bg)', fontSize: 14, fontWeight: 800 }}>✓</span>}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: isDone ? 'var(--c-gray)' : 'var(--c-text)', textDecoration: isDone ? 'line-through' : 'none', marginBottom: 2 }}>
                    {t.text}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--c-grayDim)' }}>
                    {cat?.emoji} {cat?.name}{t.recurrence === 'daily' ? ' · diaria' : ''}{t.time ? ` · ${t.time}` : ''}
                  </div>
                </div>

                <span style={{ fontSize: 13, fontWeight: 700, color: isDone ? 'var(--c-grayDim)' : 'var(--c-accent)', flexShrink: 0 }}>
                  +{earn}
                </span>
              </div>

              {/* Slider expandible */}
              {isActive && (
                <div style={{ background: 'var(--c-surface2)', border: `1px solid color-mix(in srgb, var(--c-accent) 27%, transparent)`, borderTop: 'none', borderRadius: '0 0 14px 14px', padding: '12px 16px' }}>
                  <SlideComplete
                    pts={earn}
                    onComplete={() => { onToggle(t.id, dk); setActive(null) }}
                    onCancel={() => setActive(null)}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* ── PRÓXIMOS PREMIOS ── */}
      {near.length > 0 && (
        <>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--c-text)', marginBottom: 10 }}>
            Próximos a canjear
          </div>
          <div className="scroll-x" style={{ gap: 10 }}>
            {near.map((r) => (
              <div key={r.id} style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 16, padding: '16px 14px', flexShrink: 0, width: 140 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{r.emoji}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--c-text)', marginBottom: 4, lineHeight: 1.3 }}>{r.name}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--c-blue)' }}>
                  {r.cost} <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--c-gray)' }}>pts</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--c-grayDim)', marginTop: 2 }}>faltan {r.cost - points}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
