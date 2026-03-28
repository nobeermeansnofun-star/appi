// ─────────────────────────────────────────────
// ColorPicker.jsx — Selector de color con paleta + input nativo
// ─────────────────────────────────────────────

import { COLOR_PALETTE } from '../../config/constants.js'

export default function ColorPicker({ value, onChange }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
      {COLOR_PALETTE.map((col) => (
        <button
          key={col}
          onClick={() => onChange(col)}
          className={`color-swatch ${value === col ? 'selected' : ''}`}
          style={{ background: col }}
        />
      ))}
      {/* Input de color libre */}
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="color-swatch"
        title="Color personalizado"
        style={{ background: value }}
      />
    </div>
  )
}
