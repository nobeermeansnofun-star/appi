// ─────────────────────────────────────────────
// Toast.jsx — Notificación temporal inferior
// ─────────────────────────────────────────────

import { useEffect } from 'react'

export default function Toast({ msg, pts, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="toast">
      <span style={{ color: 'var(--c-accent)', fontSize: 18 }}>✦</span>
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{msg}</span>
      {pts && (
        <span style={{ color: 'var(--c-accent)', fontWeight: 700, flexShrink: 0 }}>
          +{pts} pts
        </span>
      )}
    </div>
  )
}
