// ─────────────────────────────────────────────
// Menu.jsx — Hub principal del menú
// Enruta a cada sub-vista de configuración
// ─────────────────────────────────────────────

import { useState } from 'react'
import Actividad    from './Actividad.jsx'
import CatConfig    from './config/CatConfig.jsx'
import NivelesConfig from './config/NivelesConfig.jsx'
import TemaConfig   from './config/TemaConfig.jsx'
import PerfilConfig from './config/PerfilConfig.jsx'

const MENU_ITEMS = [
  { id: 'actividad',  label: 'Actividad e historial',  sub: 'Estadísticas y actividad completa',    icon: '📊' },
  { id: 'categorias', label: 'Categorías y tareas',    sub: 'Gestionar categorías y subcategorías', icon: '📂' },
  { id: 'niveles',    label: 'Niveles y puntos',       sub: 'Personalizar nombres y umbrales',      icon: '⭐' },
  { id: 'tema',       label: 'Tema y apariencia',      sub: 'Color acento, fondo, tipografía',      icon: '🎨' },
  { id: 'perfil',     label: 'Perfil y configuración', sub: 'Nombre, multiplicadores, racha',       icon: '⚙️' },
]

export default function Menu({ tasks, cats, setCats, streak, levels, setLevels, theme, setTheme, profile, setProfile }) {
  const [view, setView] = useState(null)

  if (view === 'actividad')  return <Actividad    tasks={tasks} cats={cats} streak={streak} onBack={() => setView(null)} />
  if (view === 'categorias') return <CatConfig    cats={cats} setCats={setCats} onBack={() => setView(null)} />
  if (view === 'niveles')    return <NivelesConfig levels={levels} setLevels={setLevels} onBack={() => setView(null)} />
  if (view === 'tema')       return <TemaConfig    theme={theme} setTheme={setTheme} onBack={() => setView(null)} />
  if (view === 'perfil')     return <PerfilConfig  profile={profile} setProfile={setProfile} onBack={() => setView(null)} />

  return (
    <div style={{ paddingBottom: 24 }}>
      <h2 className="section-title">Menú</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {MENU_ITEMS.map((item) => (
          <button key={item.id} onClick={() => setView(item.id)} style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)', borderRadius: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--c-surface2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
              {item.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--c-text)', marginBottom: 2 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: 'var(--c-gray)' }}>{item.sub}</div>
            </div>
            <span style={{ color: 'var(--c-gray)', fontSize: 20 }}>›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
