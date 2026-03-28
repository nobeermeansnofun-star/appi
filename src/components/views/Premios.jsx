// ─────────────────────────────────────────────
// Premios.jsx — Tienda de recompensas
// ─────────────────────────────────────────────

import { useState } from 'react'
import Sheet from '../ui/Sheet.jsx'
import { REWARD_EMOJIS } from '../../config/constants.js'

export default function Premios({ points, rewards, onAdd, onRedeem, onDel }) {
  const [show,  setShow]  = useState(false)
  const [name,  setName]  = useState('')
  const [cost,  setCost]  = useState(100)
  const [emoji, setEmoji] = useState('🎁')

  const submit = () => {
    if (!name.trim()) return
    onAdd({ id: Date.now(), name, cost, emoji, redeemed: 0 })
    setName(''); setCost(100); setShow(false)
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      <h2 className="section-title">Premios</h2>

      {/* Puntos disponibles */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--c-gray)', fontWeight: 600, marginBottom: 4 }}>Puntos canjeables</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
              <span style={{ fontSize: 40, fontWeight: 800, color: 'var(--c-text)' }}>{points.toLocaleString()}</span>
              <span style={{ fontSize: 16, color: 'var(--c-gray)' }}>pts</span>
            </div>
          </div>
          <div style={{ fontSize: 28, opacity: 0.2 }}>🎁</div>
        </div>
      </div>

      <div className="section-label">CANJEABLES</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rewards.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🎁</div>
            Creá tu primer premio.
          </div>
        )}

        {rewards.map((r) => {
          const ok      = points >= r.cost
          const missing = r.cost - points
          return (
            <div key={r.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative' }}>
              <div style={{ fontSize: 28, flexShrink: 0 }}>{r.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--c-text)', marginBottom: 3 }}>{r.name}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--c-blue)' }}>
                  {r.cost.toLocaleString()} <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--c-gray)' }}>pts</span>
                </div>
                {r.redeemed > 0 && <div style={{ fontSize: 11, color: 'var(--c-grayDim)', marginTop: 2 }}>Canjeado {r.redeemed}×</div>}
              </div>
              {ok
                ? <button onClick={() => onRedeem(r)} style={{ background: 'var(--c-accent)', border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 700, color: 'var(--c-bg)', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0 }}>Canjear</button>
                : <span style={{ fontSize: 11, color: 'var(--c-grayDim)', flexShrink: 0 }}>faltan {missing}</span>
              }
              <button onClick={() => onDel(r.id)} style={{ position: 'absolute', top: 10, right: ok ? 80 : 10, background: 'none', border: 'none', color: 'var(--c-grayDim)', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>×</button>
            </div>
          )
        })}
      </div>

      <button onClick={() => setShow(true)} style={{ marginTop: 14, width: '100%', background: 'var(--c-surface)', border: '1px dashed var(--c-border)', borderRadius: 14, padding: 14, fontSize: 14, color: 'var(--c-gray)', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600 }}>
        + Nuevo premio
      </button>

      {show && (
        <Sheet title="Nuevo premio" onClose={() => setShow(false)}>
          <div>
            <label className="field-label">ÍCONO</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {REWARD_EMOJIS.map((em) => (
                <button key={em} onClick={() => setEmoji(em)} style={{ width: 38, height: 38, borderRadius: 10, border: '1px solid', borderColor: emoji === em ? 'var(--c-accent)' : 'var(--c-border)', background: emoji === em ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent', fontSize: 20, cursor: 'pointer' }}>
                  {em}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="field-label">NOMBRE</label>
            <input className="input" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Delivery, tarde libre..." />
          </div>
          <div>
            <label className="field-label">COSTO EN PUNTOS</label>
            <input className="input" type="number" value={cost} onChange={(e) => setCost(Number(e.target.value))} min={5} />
          </div>
          <div style={{ display: 'flex', gap: 10, paddingBottom: 4 }}>
            <button className="btn-ghost" style={{ flex: 1 }} onClick={() => setShow(false)}>Cancelar</button>
            <button className="btn-primary" style={{ flex: 1 }} onClick={submit} disabled={!name.trim()}>Crear</button>
          </div>
        </Sheet>
      )}
    </div>
  )
}
