// ─────────────────────────────────────────────
// PerfilConfig.jsx — Nombre, multiplicadores, racha, notificaciones
// ─────────────────────────────────────────────

export default function PerfilConfig({ profile, setProfile, onBack }) {
  const set = (key, val) => setProfile((p) => ({ ...p, [key]: val }))

  const toggleNotifs = async () => {
    if (!profile.notificationsEnabled) {
      const perm = typeof Notification !== 'undefined'
        ? await Notification.requestPermission()
        : 'denied'
      set('notificationsEnabled', perm === 'granted')
    } else {
      set('notificationsEnabled', false)
    }
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      <div className="back-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <span className="back-title">Perfil y configuración</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Nombre */}
        <div className="card">
          <label className="field-label">NOMBRE</label>
          <input className="input" value={profile.name} onChange={(e) => set('name', e.target.value)} />
        </div>

        {/* Multiplicador alta prioridad */}
        <div className="card">
          <label className="field-label">MULTIPLICADOR PRIORIDAD ALTA</label>
          <div style={{ fontSize: 12, color: 'var(--c-gray)', marginBottom: 10 }}>
            Las tareas marcadas como "Alta" multiplican sus puntos por este valor.
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[1.2, 1.5, 2, 2.5, 3].map((v) => (
              <button key={v} onClick={() => set('highPriorityMultiplier', v)} style={{ border: '1px solid', borderRadius: 10, padding: '10px 16px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                borderColor: profile.highPriorityMultiplier === v ? 'var(--c-accent)' : 'var(--c-border)',
                background:  profile.highPriorityMultiplier === v ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent',
                color:       profile.highPriorityMultiplier === v ? 'var(--c-accent)' : 'var(--c-gray)' }}>
                ×{v}
              </button>
            ))}
          </div>
        </div>

        {/* Bonus racha */}
        <div className="card">
          <label className="field-label">BONUS DE RACHA (%)</label>
          <div style={{ fontSize: 12, color: 'var(--c-gray)', marginBottom: 10 }}>
            % extra de puntos cuando tenés racha activa.
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[0, 5, 10, 15, 20, 25].map((v) => (
              <button key={v} onClick={() => set('streakBonusPct', v)} style={{ border: '1px solid', borderRadius: 10, padding: '10px 14px', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                borderColor: profile.streakBonusPct === v ? 'var(--c-accent)' : 'var(--c-border)',
                background:  profile.streakBonusPct === v ? 'color-mix(in srgb, var(--c-accent) 13%, transparent)' : 'transparent',
                color:       profile.streakBonusPct === v ? 'var(--c-accent)' : 'var(--c-gray)' }}>
                {v === 0 ? 'Sin bonus' : `+${v}%`}
              </button>
            ))}
          </div>
        </div>

        {/* Notificaciones */}
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--c-text)', marginBottom: 2 }}>Notificaciones</div>
            <div style={{ fontSize: 12, color: 'var(--c-gray)' }}>Recordatorios de tareas pendientes</div>
          </div>
          <button onClick={toggleNotifs} className={`toggle ${profile.notificationsEnabled ? 'on' : 'off'}`}>
            <div className="toggle-thumb" />
          </button>
        </div>

        {/* Zona de peligro */}
        <div className="card" style={{ border: '1px solid color-mix(in srgb, var(--c-red) 30%, transparent)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--c-text)', marginBottom: 4 }}>Zona de peligro</div>
          <div style={{ fontSize: 12, color: 'var(--c-gray)', marginBottom: 12 }}>Esta acción no se puede deshacer.</div>
          <button className="btn-danger" onClick={() => {
            if (window.confirm('¿Resetear todos los puntos a cero?')) {
              localStorage.removeItem('ax_pts')
              localStorage.removeItem('ax_total')
              window.location.reload()
            }
          }}>
            Resetear puntos a cero
          </button>
        </div>

      </div>
    </div>
  )
}
