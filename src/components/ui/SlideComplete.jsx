// ─────────────────────────────────────────────
// SlideComplete.jsx — Slider para completar tarea
// ─────────────────────────────────────────────

import { useState } from 'react'

export default function SlideComplete({ onComplete, onCancel, pts }) {
  const [x,    setX]    = useState(0)
  const [drag, setDrag] = useState(false)

  const TRACK_W = 260
  const BTN_W   = 48
  const MAX_X   = TRACK_W - BTN_W - 8
  const pct     = Math.min(x / MAX_X, 1)

  const startDrag = (clientX) => {
    setDrag(true)
    const startOffset = clientX - x

    const onMove = (ev) => {
      const cx = ev.touches ? ev.touches[0].clientX : ev.clientX
      const nx = Math.max(0, Math.min(cx - startOffset, MAX_X))
      setX(nx)
      if (nx >= MAX_X - 5) { setDrag(false); onComplete() }
    }

    const onEnd = () => {
      setDrag(false)
      setX(0)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup',   onEnd)
      document.removeEventListener('touchmove', onMove)
      document.removeEventListener('touchend',  onEnd)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup',   onEnd)
    document.addEventListener('touchmove', onMove, { passive: true })
    document.addEventListener('touchend',  onEnd)
  }

  return (
    <div style={{ marginTop: 8 }}>
      {/* Track */}
      <div
        className="no-select"
        style={{
          width: TRACK_W, height: 56, borderRadius: 28,
          background: `linear-gradient(90deg, color-mix(in srgb, var(--c-accent) 20%, transparent), color-mix(in srgb, var(--c-accent) 7%, transparent))`,
          border: '1px solid color-mix(in srgb, var(--c-accent) 27%, transparent)',
          position: 'relative', overflow: 'hidden',
        }}>

        {/* Fill */}
        <div style={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${pct * 100}%`,
          background: 'color-mix(in srgb, var(--c-accent) 13%, transparent)',
          transition: drag ? 'none' : 'width .2s',
        }} />

        {/* Label */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, color: 'var(--c-accent)', fontWeight: 600,
          pointerEvents: 'none', opacity: 1 - pct,
        }}>
          Deslizá para completar →
        </div>

        {/* Thumb */}
        <div
          onMouseDown={(e) => startDrag(e.clientX)}
          onTouchStart={(e) => startDrag(e.touches[0].clientX)}
          style={{
            position: 'absolute', top: 4, left: 4 + x,
            width: BTN_W, height: BTN_W, borderRadius: '50%',
            background: 'var(--c-accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'grab',
            transition: drag ? 'none' : 'left .2s',
            boxShadow: '0 0 16px color-mix(in srgb, var(--c-accent) 40%, transparent)',
          }}>
          <span style={{ fontSize: 22, color: 'var(--c-bg)' }}>›</span>
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, padding: '0 4px' }}>
        <span style={{ fontSize: 12, color: 'var(--c-gray)' }}>{pts} pts al completar</span>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'var(--c-gray)', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}>
          Cancelar
        </button>
      </div>
    </div>
  )
}
