// ─────────────────────────────────────────────
// NivelesConfig.jsx — Editar niveles y umbrales de puntos
// ─────────────────────────────────────────────

import { useState } from 'react'

export default function NivelesConfig({ levels, setLevels, onBack }) {
  const [newName, setNewName] = useState('')
  const [newMin,  setNewMin]  = useState(0)

  const sorted = [...levels].sort((a, b) => a.min - b.min)

  const update = (id, patch) => setLevels((p) => p.map((l) => l.id === id ? { ...l, ...patch } : l))
  const remove = (id)        => setLevels((p) => p.filter((l) => l.id !== id))

  const add = () => {
    if (!newName.trim()) return
    setLevels((p) => [...p, { id: 'l' + Date.now(), name: newName, min: newMin }])
    setNewName(''); setNewMin(0)
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      <div className="back-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-title">Niveles</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {sorted.map((l, i) => (
          <div key={l.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'color-mix(in srgb, var(--c-accent) 13%, transparent)', border: '2px solid var(--c-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 13, fontWeight: 700, color: 'var(--c-accent)' }}>
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <input value={l.name} onChange={(e) => update(l.id, { name: e.target.value })}
                style={{ background: 'transparent', border: 'none', color: 'var(--c-text)', fontSize: 15, fontWeight: 600, outline: 'none', fontFamily: 'inherit', width: '100%', marginBottom: 4 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 12, color: 'var(--c-gray)' }}>Desde</span>
                <input type="number" value={l.min} onChange={(e) => update(l.id, { min: Number(e.target.value) })}
                  style={{ width: 72, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 6, padding: '4px 8px', color: 'var(--c-accent)', fontSize: 13, fontWeight: 700, outline: 'none', fontFamily: 'inherit' }} />
                <span style={{ fontSize: 12, color: 'var(--c-gray)' }}>pts</span>
              </div>
            </div>
            <button onClick={() => remove(l.id)} style={{ background: 'none', border: 'none', color: 'var(--c-grayDim)', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}>×</button>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 12 }}>Nuevo nivel</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nombre del nivel"
            style={{ flex: 2, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 10, padding: '11px 14px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
          <input type="number" value={newMin} onChange={(e) => setNewMin(Number(e.target.value))} placeholder="pts mín"
            style={{ width: 90, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 10, padding: '11px 12px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
        </div>
        <button className="btn-primary" onClick={add} disabled={!newName.trim()} style={{ width: '100%' }}>
          Agregar nivel
        </button>
      </div>
    </div>
  )
}
