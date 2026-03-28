// ─────────────────────────────────────────────
// App.jsx — Componente raíz
// Solo maneja estado global y lógica de negocio.
// Toda la UI está en src/components/
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react'

// Hooks
import useLocalStorage from './hooks/useLocalStorage.js'
import useTheme        from './hooks/useTheme.js'

// Config
import {
  DEFAULT_THEME,
  DEFAULT_CATEGORIES,
  DEFAULT_LEVELS,
  DEFAULT_REWARDS,
  DEFAULT_PROFILE,
} from './config/defaults.js'

// Utils
import { todayKey, calcPoints } from './utils/helpers.js'

// Componentes de vistas
import Home    from './components/views/Home.jsx'
import Tareas  from './components/views/Tareas.jsx'
import Premios from './components/views/Premios.jsx'
import Menu    from './components/views/Menu.jsx'

// Componentes UI globales
import BottomNav from './components/BottomNav.jsx'
import TaskForm  from './components/TaskForm.jsx'
import Toast     from './components/ui/Toast.jsx'
import Confetti  from './components/ui/Confetti.jsx'

// ─────────────────────────────────────────────
// Carga de tipografías de Google Fonts
// Para agregar una nueva fuente: añadila en
// src/config/constants.js → FONT_OPTIONS
// ─────────────────────────────────────────────
import { FONT_OPTIONS } from './config/constants.js'
const FONTS_URL = `https://fonts.googleapis.com/css2?${
  FONT_OPTIONS.map((f) => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700;800;900`).join('&')
}&display=swap`

export default function App() {
  // ── Persistencia ──────────────────────────────
  const [tasks,   setTasks]   = useLocalStorage('ax_tasks',   [])
  const [cats,    setCats]    = useLocalStorage('ax_cats',    DEFAULT_CATEGORIES)
  const [rewards, setRewards] = useLocalStorage('ax_rewards', DEFAULT_REWARDS)
  const [points,  setPoints]  = useLocalStorage('ax_pts',     0)
  const [total,   setTotal]   = useLocalStorage('ax_total',   0)
  const [streak,  setStreak]  = useLocalStorage('ax_streak',  0)
  const [lastDay, setLastDay] = useLocalStorage('ax_lastday', '')
  const [levels,  setLevels]  = useLocalStorage('ax_levels',  DEFAULT_LEVELS)
  const [theme,   setTheme]   = useLocalStorage('ax_theme',   DEFAULT_THEME)
  const [profile, setProfile] = useLocalStorage('ax_profile', DEFAULT_PROFILE)

  // ── UI ────────────────────────────────────────
  const [tab,    setTab]    = useState('inicio')
  const [toast,  setToast]  = useState(null)
  const [confetti, setConfetti] = useState(false)
  const [modal,  setModal]  = useState(null) // null | 'new' | task object

  // ── Tema (inyecta CSS variables) ──────────────
  useTheme(theme)

  // ── Google Fonts ──────────────────────────────
  useEffect(() => {
    const link = document.createElement('link')
    link.rel  = 'stylesheet'
    link.href = FONTS_URL
    document.head.appendChild(link)
  }, [])

  // ── Racha diaria ──────────────────────────────
  useEffect(() => {
    const dk = todayKey()
    if (lastDay === dk) return
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yk = yesterday.toISOString().split('T')[0]
    setStreak(lastDay === yk ? streak + 1 : 1)
    setLastDay(dk)
  }, [])

  // ── Confetti helper ───────────────────────────
  const fireConfetti = () => {
    setConfetti(true)
    setTimeout(() => setConfetti(false), 2600)
  }

  // ── Guardar / editar tarea ────────────────────
  const saveTask = (task) =>
    setTasks((prev) => {
      const exists = prev.find((t) => t.id === task.id)
      return exists ? prev.map((t) => t.id === task.id ? task : t) : [...prev, task]
    })

  // ── Completar / descompletar tarea ────────────
  const toggleTask = (id, dateKey) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t

        const wasDone = !!t.completions?.[dateKey]
        let   earn    = calcPoints(t, cats, profile)

        // Bonus racha
        if (!wasDone && streak > 1 && profile.streakBonusPct > 0)
          earn = Math.round(earn * (1 + profile.streakBonusPct / 100))

        if (!wasDone) {
          setPoints((p) => p + earn)
          setTotal((p) => p + earn)
          setToast({ msg: t.text.slice(0, 32) + (t.text.length > 32 ? '…' : ''), pts: earn })
          if (Math.random() > 0.5) fireConfetti()
        } else {
          const base = calcPoints(t, cats, profile)
          setPoints((p) => Math.max(0, p - base))
          setTotal((p)  => Math.max(0, p - base))
        }

        const completions = { ...t.completions }
        if (wasDone) delete completions[dateKey]
        else completions[dateKey] = new Date().toISOString()

        return { ...t, completions }
      })
    )
  }

  // ── Eliminar tarea ────────────────────────────
  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id)
    if (task) {
      const earned = calcPoints(task, cats, profile) * Object.keys(task.completions || {}).length
      setPoints((p) => Math.max(0, p - earned))
      setTotal((p)  => Math.max(0, p - earned))
    }
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  // ── Canjear premio ────────────────────────────
  const redeemReward = (reward) => {
    if (points < reward.cost) return
    setPoints((p) => p - reward.cost)
    setRewards((prev) => prev.map((r) => r.id === reward.id ? { ...r, redeemed: r.redeemed + 1 } : r))
    setToast({ msg: `¡${reward.name} canjeado! 🎉`, pts: null })
    fireConfetti()
  }

  // ── Render ────────────────────────────────────
  return (
    <>
      <Confetti on={confetti} />
      {toast && <Toast msg={toast.msg} pts={toast.pts} onDone={() => setToast(null)} />}

      {/* Contenido scrolleable */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 0', WebkitOverflowScrolling: 'touch' }}>
        {tab === 'inicio'  && (
          <Home
            tasks={tasks} cats={cats} points={points}
            totalEarned={total} streak={streak}
            rewards={rewards} levels={levels} profile={profile}
            onToggle={toggleTask} onAdd={() => setModal('new')}
          />
        )}
        {tab === 'tareas' && (
          <Tareas
            tasks={tasks} cats={cats} profile={profile}
            onToggle={toggleTask}
            onEdit={(t) => setModal(t)}
            onDel={deleteTask}
          />
        )}
        {tab === 'premios' && (
          <Premios
            points={points} rewards={rewards}
            onAdd={(r) => setRewards((p) => [...p, r])}
            onRedeem={redeemReward}
            onDel={(id) => setRewards((p) => p.filter((r) => r.id !== id))}
          />
        )}
        {tab === 'menu' && (
          <Menu
            tasks={tasks} cats={cats} setCats={setCats}
            streak={streak} levels={levels} setLevels={setLevels}
            theme={theme} setTheme={setTheme}
            profile={profile} setProfile={setProfile}
          />
        )}
      </div>

      {/* Navegación inferior */}
      <BottomNav active={tab} onChange={setTab} onAdd={() => setModal('new')} />

      {/* Modal de tarea */}
      {modal && (
        <TaskForm
          cats={cats}
          task={modal === 'new' ? null : modal}
          profile={profile}
          onSave={saveTask}
          onClose={() => setModal(null)}
        />
      )}
    </>
  )
}
