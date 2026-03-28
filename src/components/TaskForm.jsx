// ─────────────────────────────────────────────
// TaskForm.jsx — Formulario para crear / editar tareas
// ─────────────────────────────────────────────

import { useState } from 'react'
import Sheet     from './ui/Sheet.jsx'
import DayPicker from './ui/DayPicker.jsx'
import { todayKey, calcPoints } from '../utils/helpers.js'

export default function TaskForm({ cats, task, onSave, onClose, profile }) {
  const [text,  setText]  = useState(task?.text      || '')
  const [catId, setCatId] = useState(task?.catId     || cats[0]?.id || '')
  const [subId, setSubId] = useState(task?.subId     || '')
  const [prio,  setPrio]  = useState(task?.priority  || 'normal')
  const [rec,   setRec]   = useState(task?.recurrence|| 'none')
  const [days,  setDays]  = useState(task?.recDays   || [])
  const [start, setStart] = useState(task?.startDate || todayKey())
  const [time,  setTime]  = useState(task?.time      || '')

  const cat  = cats.find((c) => c.id === catId)
  const earn = cat ? calcPoints({ catId, priority: prio }, cats, profile) : 0

  const save = () => {
    if (!text.trim()) return
    onSave({
      id:          task?.id || Date.now(),
      text, catId, subId,
      priority:    prio,
      recurrence:  rec,
      recDays:     days,
      startDate:   start,
      time,
      completions: task?.completions || {},
    })
    onClose()
  }

  return (
    <Sheet title={task ? 'Editar tarea' : 'Nueva tarea'} onClose={onClose}>

      {/* Texto */}
      <div>
        <label className="field-label">TAREA</label>
        <input className="input" autoFocus value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && save()}
          placeholder="¿Qué hay que hacer?" />
      </div>

      {/* Categoría */}
      <div>
        <label className="field-label">CATEGORÍA</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {cats.map((c) => (
            <button key={c.id} onClick={() => { setCatId(c.id); setSubId('') }}
              style={{
                border: '1px solid', borderRadius: 20, padding: '7px 14px',
                fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                borderColor: catId === c.id ? c.color : 'var(--c-border)',
                background:  catId === c.id ? c.color + '22' : 'transparent',
                color:       catId === c.id ? c.color : 'var(--c-gray)',
                fontWeight:  catId === c.id ? 600 : 400,
              }}>
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategoría */}
      {cat?.subs?.length > 0 && (
        <div>
          <label className="field-label">SUBCATEGORÍA</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button onClick={() => setSubId('')}
              style={{ border: '1px solid', borderRadius: 20, padding: '7px 14px', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                borderColor: subId === '' ? 'var(--c-text)' : 'var(--c-border)',
                background:  subId === '' ? 'color-mix(in srgb, var(--c-text) 10%, transparent)' : 'transparent',
                color:       subId === '' ? 'var(--c-text)' : 'var(--c-gray)' }}>—</button>
            {cat.subs.map((s) => (
              <button key={s.id} onClick={() => setSubId(s.id)}
                style={{ border: '1px solid', borderRadius: 20, padding: '7px 14px', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                  borderColor: subId === s.id ? 'var(--c-text)' : 'var(--c-border)',
                  background:  subId === s.id ? 'color-mix(in srgb, var(--c-text) 10%, transparent)' : 'transparent',
                  color:       subId === s.id ? 'var(--c-text)' : 'var(--c-gray)' }}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Prioridad + Hora */}
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <label className="field-label">PRIORIDAD</label>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => setPrio('normal')}
              style={{ flex: 1, border: '1px solid', borderRadius: 10, padding: '10px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
                borderColor: prio === 'normal' ? 'var(--c-accent)' : 'var(--c-border)',
                background:  prio === 'normal' ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent',
                color:       prio === 'normal' ? 'var(--c-accent)' : 'var(--c-gray)' }}>
              Normal
            </button>
            <button onClick={() => setPrio('alta')}
              style={{ flex: 1, border: '1px solid', borderRadius: 10, padding: '10px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600,
                borderColor: prio === 'alta' ? 'var(--c-red)' : 'var(--c-border)',
                background:  prio === 'alta' ? 'color-mix(in srgb, var(--c-red) 13%, transparent)' : 'transparent',
                color:       prio === 'alta' ? 'var(--c-red)' : 'var(--c-gray)' }}>
              Alta ×{profile.highPriorityMultiplier}
            </button>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <label className="field-label">HORA</label>
          <input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
      </div>

      {/* Recurrencia */}
      <div>
        <label className="field-label">RECURRENCIA</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {[['none','Una vez'],['daily','Diaria'],['weekly','Semanal'],['monthly','Mensual'],['custom','Específica']].map(([k, l]) => (
            <button key={k} onClick={() => setRec(k)}
              style={{ border: '1px solid', borderRadius: 20, padding: '7px 13px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
                borderColor: rec === k ? 'var(--c-accent)' : 'var(--c-border)',
                background:  rec === k ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent',
                color:       rec === k ? 'var(--c-accent)' : 'var(--c-gray)',
                fontWeight:  rec === k ? 600 : 400 }}>
              {l}
            </button>
          ))}
        </div>
        {(rec === 'weekly' || rec === 'custom') && (
          <>
            <label className="field-label">DÍAS</label>
            <DayPicker value={days} onChange={setDays} />
          </>
        )}
      </div>

      {/* Fecha inicio */}
      <div>
        <label className="field-label">FECHA DE INICIO</label>
        <input className="input" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
      </div>

      {/* Puntos preview */}
      <div style={{ background: 'color-mix(in srgb, var(--c-accent) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--c-accent) 20%, transparent)', borderRadius: 10, padding: '11px 14px', fontSize: 13, color: 'var(--c-accent)', fontWeight: 700 }}>
        ✦ Valor: {earn} pts{prio === 'alta' ? ` (×${profile.highPriorityMultiplier})` : ''}
      </div>

      {/* Acciones */}
      <div style={{ display: 'flex', gap: 10, paddingBottom: 4 }}>
        <button className="btn-ghost" style={{ flex: 1 }} onClick={onClose}>Cancelar</button>
        <button className="btn-primary" style={{ flex: 1 }} onClick={save} disabled={!text.trim()}>
          {task ? 'Guardar' : 'Agregar'}
        </button>
      </div>

    </Sheet>
  )
}
