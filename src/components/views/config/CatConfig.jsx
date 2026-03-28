// ─────────────────────────────────────────────
// CatConfig.jsx — Editar categorías y subcategorías
// ─────────────────────────────────────────────

import { useState } from 'react'
import ColorPicker from '../../ui/ColorPicker.jsx'
import { EMOJI_LIST } from '../../../config/constants.js'

export default function CatConfig({ cats, setCats, onBack }) {
  const [editId,  setEditId]  = useState(null)
  const [addSub,  setAddSub]  = useState(null)
  const [subName, setSubName] = useState('')
  const [newName, setNewName] = useState('')
  const [newEmoji,setNewEmoji]= useState('🎯')
  const [newColor,setNewColor]= useState('#4A9EFF')
  const [newPts,  setNewPts]  = useState(10)

  const update  = (id, patch) => setCats((p) => p.map((c) => c.id === id ? { ...c, ...patch } : c))
  const remove  = (id)        => setCats((p) => p.filter((c) => c.id !== id))

  const addSubFn = (catId) => {
    if (!subName.trim()) return
    setCats((p) => p.map((c) => c.id === catId ? { ...c, subs: [...c.subs, { id: 's' + Date.now(), name: subName }] } : c))
    setSubName(''); setAddSub(null)
  }
  const removeSub = (catId, sid) =>
    setCats((p) => p.map((c) => c.id === catId ? { ...c, subs: c.subs.filter((s) => s.id !== sid) } : c))

  const addCat = () => {
    if (!newName.trim()) return
    setCats((p) => [...p, { id: 'c' + Date.now(), name: newName, emoji: newEmoji, color: newColor, pts: newPts, subs: [] }])
    setNewName(''); setNewPts(10)
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      <div className="back-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-title">Categorías</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
        {cats.map((cat) => (
          <div key={cat.id} style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 14, overflow: 'hidden' }}>

            {/* Fila principal */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderLeft: `4px solid ${cat.color}` }}>
              <span style={{ fontSize: 22 }}>{cat.emoji}</span>

              {editId === cat.id ? (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input value={cat.name} onChange={(e) => update(cat.id, { name: e.target.value })}
                      style={{ flex: 1, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 8, padding: '9px 12px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
                    <input type="number" value={cat.pts} onChange={(e) => update(cat.id, { pts: Number(e.target.value) })}
                      style={{ width: 65, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 8, padding: '9px 12px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label className="field-label">COLOR</label>
                    <ColorPicker value={cat.color} onChange={(v) => update(cat.id, { color: v })} />
                  </div>
                  <div>
                    <label className="field-label">EMOJI</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {EMOJI_LIST.map((em) => (
                        <button key={em} onClick={() => update(cat.id, { emoji: em })} style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid', borderColor: cat.emoji === em ? 'var(--c-accent)' : 'var(--c-border)', background: cat.emoji === em ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent', fontSize: 16, cursor: 'pointer' }}>
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button className="btn-primary" style={{ alignSelf: 'flex-start', padding: '8px 18px', fontSize: 13 }} onClick={() => setEditId(null)}>Listo</button>
                </div>
              ) : (
                <>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--c-text)' }}>{cat.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--c-gray)' }}>{cat.pts} pts · {cat.subs.length} subcategorías</div>
                  </div>
                  <button onClick={() => setEditId(cat.id)} style={{ background: 'none', border: '1px solid var(--c-border)', borderRadius: 8, padding: '5px 12px', fontSize: 12, color: 'var(--c-gray)', cursor: 'pointer', fontFamily: 'inherit' }}>Editar</button>
                  <button onClick={() => remove(cat.id)} style={{ background: 'none', border: 'none', color: 'var(--c-grayDim)', fontSize: 18, cursor: 'pointer', lineHeight: 1, marginLeft: 4 }}>×</button>
                </>
              )}
            </div>

            {/* Subcategorías */}
            <div style={{ padding: '8px 16px 12px 52px', borderTop: '1px solid var(--c-border)', background: 'rgba(0,0,0,0.15)' }}>
              <label className="field-label">SUBCATEGORÍAS</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {cat.subs.map((s) => (
                  <span key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 20, padding: '4px 10px', fontSize: 12, color: 'var(--c-text)' }}>
                    {s.name}
                    <button onClick={() => removeSub(cat.id, s.id)} style={{ background: 'none', border: 'none', color: 'var(--c-grayDim)', cursor: 'pointer', fontSize: 14, lineHeight: 1 }}>×</button>
                  </span>
                ))}
                {addSub === cat.id ? (
                  <div style={{ display: 'flex', gap: 5 }}>
                    <input autoFocus value={subName} onChange={(e) => setSubName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addSubFn(cat.id)}
                      placeholder="Nombre" style={{ width: 110, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 20, padding: '4px 10px', color: 'var(--c-text)', fontSize: 12, outline: 'none', fontFamily: 'inherit' }} />
                    <button onClick={() => addSubFn(cat.id)} style={{ background: 'var(--c-accent)', border: 'none', borderRadius: 20, padding: '4px 10px', fontSize: 12, color: 'var(--c-bg)', fontWeight: 700, cursor: 'pointer' }}>+</button>
                    <button onClick={() => setAddSub(null)} style={{ background: 'none', border: '1px solid var(--c-border)', borderRadius: 20, padding: '4px 10px', fontSize: 12, color: 'var(--c-gray)', cursor: 'pointer' }}>✕</button>
                  </div>
                ) : (
                  <button onClick={() => { setAddSub(cat.id); setSubName('') }} style={{ background: 'transparent', border: '1px dashed var(--c-border)', borderRadius: 20, padding: '4px 10px', fontSize: 12, color: 'var(--c-grayDim)', cursor: 'pointer', fontFamily: 'inherit' }}>+ Sub</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nueva categoría */}
      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 14 }}>Nueva categoría</div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Nombre"
            style={{ flex: 2, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 10, padding: '11px 14px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
          <input type="number" value={newPts} onChange={(e) => setNewPts(Number(e.target.value))} placeholder="pts"
            style={{ width: 72, background: 'var(--c-surface2)', border: '1px solid var(--c-border)', borderRadius: 10, padding: '11px 12px', color: 'var(--c-text)', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
        </div>
        <label className="field-label">EMOJI</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
          {EMOJI_LIST.map((em) => (
            <button key={em} onClick={() => setNewEmoji(em)} style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid', borderColor: newEmoji === em ? 'var(--c-accent)' : 'var(--c-border)', background: newEmoji === em ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent', fontSize: 16, cursor: 'pointer' }}>
              {em}
            </button>
          ))}
        </div>
        <label className="field-label">COLOR</label>
        <div style={{ marginBottom: 14 }}>
          <ColorPicker value={newColor} onChange={setNewColor} />
        </div>
        <button className="btn-primary" onClick={addCat} disabled={!newName.trim()} style={{ width: '100%' }}>
          Crear categoría
        </button>
      </div>
    </div>
  )
}
