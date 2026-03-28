// ─────────────────────────────────────────────
// TemaConfig.jsx — Editor de tema: colores, fuente
// ─────────────────────────────────────────────

import ColorPicker from '../../ui/ColorPicker.jsx'
import { FONT_OPTIONS, THEME_PRESETS } from '../../../config/constants.js'
import { DEFAULT_THEME } from '../../../config/defaults.js'

export default function TemaConfig({ theme, setTheme, onBack }) {
  const set   = (key, val) => setTheme((p) => ({ ...p, [key]: val }))
  const reset = () => setTheme(DEFAULT_THEME)

  const current = { ...DEFAULT_THEME, ...theme }

  return (
    <div style={{ paddingBottom: 24 }}>
      <div className="back-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-title">Tema y apariencia</span>
      </div>

      {/* Presets */}
      <div className="section-label">PRESETS RÁPIDOS</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {THEME_PRESETS.map((p) => (
          <button key={p.label} onClick={() => setTheme((prev) => ({ ...prev, accent: p.accent, bg: p.bg }))}
            style={{ border: `2px solid ${current.accent === p.accent ? p.accent : 'var(--c-border)'}`, borderRadius: 12, padding: '10px 14px', background: p.bg, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'inherit' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: p.accent }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{p.label}</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Color acento */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 12 }}>Color acento</div>
          <ColorPicker value={current.accent} onChange={(v) => set('accent', v)} />
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 40, height: 20, borderRadius: 10, background: current.accent }} />
            <span style={{ fontSize: 13, color: 'var(--c-gray)', fontFamily: 'monospace' }}>{current.accent}</span>
          </div>
        </div>

        {/* Fondo */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 12 }}>Color de fondo</div>
          <ColorPicker value={current.bg} onChange={(v) => set('bg', v)} />
        </div>

        {/* Tarjetas */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 12 }}>Color de tarjetas</div>
          <ColorPicker value={current.surface} onChange={(v) => set('surface', v)} />
        </div>

        {/* Tipografía */}
        <div className="card">
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 12 }}>Tipografía</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {FONT_OPTIONS.map((f) => (
              <button key={f} onClick={() => set('font', f)} style={{ border: '1px solid', borderRadius: 10, padding: '8px 14px', fontSize: 13, cursor: 'pointer', fontFamily: f,
                borderColor: current.font === f ? 'var(--c-accent)' : 'var(--c-border)',
                background:  current.font === f ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent',
                color:       current.font === f ? 'var(--c-accent)' : 'var(--c-gray)',
                fontWeight:  current.font === f ? 700 : 400 }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div style={{ background: current.bg, border: `2px solid color-mix(in srgb, ${current.accent} 20%, transparent)`, borderRadius: 14, padding: 16, fontFamily: current.font }}>
          <div style={{ fontSize: 11, color: 'var(--c-gray)', marginBottom: 8, letterSpacing: 1 }}>PREVIEW</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: current.accent, marginBottom: 4 }}>1.250 pts</div>
          <div style={{ fontSize: 14, color: 'var(--c-text)', marginBottom: 8 }}>Tarea de ejemplo completada</div>
          <span style={{ display: 'inline-block', background: current.accent + '22', border: `1px solid ${current.accent}`, borderRadius: 20, padding: '4px 12px', fontSize: 12, color: current.accent, fontWeight: 600 }}>+15 pts</span>
        </div>

        <button className="btn-ghost" onClick={reset} style={{ width: '100%' }}>↺ Restablecer por defecto</button>
      </div>
    </div>
  )
}
