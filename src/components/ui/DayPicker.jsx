// ─────────────────────────────────────────────
// DayPicker.jsx — Selector de días de la semana
// ─────────────────────────────────────────────

import { DAY_KEYS, DAY_SHORT } from '../../config/constants.js'

export default function DayPicker({ value = [], onChange }) {
  const toggle = (key) =>
    onChange(value.includes(key) ? value.filter((k) => k !== key) : [...value, key])

  return (
    <div className="day-picker">
      {DAY_KEYS.map((k, i) => (
        <button
          key={k}
          onClick={() => toggle(k)}
          className={`day-btn ${value.includes(k) ? 'active' : ''}`}
        >
          {DAY_SHORT[i]}
        </button>
      ))}
    </div>
  )
}
