// ─────────────────────────────────────────────
// Sheet.jsx — Bottom Sheet reutilizable
// ─────────────────────────────────────────────

export default function Sheet({ title, onClose, children }) {
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>

        <div className="sheet-handle">
          <div className="sheet-handle-bar" />
        </div>

        <div className="sheet-header">
          <span className="sheet-title">{title}</span>
          <button className="sheet-close" onClick={onClose}>×</button>
        </div>

        <div className="sheet-body">
          {children}
        </div>

      </div>
    </div>
  )
}
