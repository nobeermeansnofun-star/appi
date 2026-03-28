// ─────────────────────────────────────────────
// BottomNav.jsx — Barra de navegación inferior
// ─────────────────────────────────────────────

const TABS = [
  { id: 'inicio',  label: 'Inicio',  icon: '⌂' },
  { id: 'tareas',  label: 'Tareas',  icon: '☰' },
  { id: 'premios', label: 'Premios', icon: '🎁' },
  { id: 'menu',    label: 'Menú',    icon: '≡' },
]

export default function BottomNav({ active, onChange, onAdd }) {
  return (
    <div className="bottom-nav">
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className={`nav-btn ${active === t.id ? 'active' : ''}`}>
          <span className="nav-icon">{t.icon}</span>
          <span className="nav-label">{t.label}</span>
        </button>
      ))}
      {/* FAB centrado */}
      <button className="fab" onClick={onAdd}>+</button>
    </div>
  )
}
