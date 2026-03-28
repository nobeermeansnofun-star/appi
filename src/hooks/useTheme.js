// ─────────────────────────────────────────────
// useTheme.js
// Inyecta variables CSS globales desde el objeto de tema.
// Para cambiar un color en toda la app basta con
// actualizar el tema guardado en localStorage.
// ─────────────────────────────────────────────

import { useEffect } from 'react'
import { DEFAULT_THEME } from '../config/defaults.js'

export default function useTheme(theme) {
  // Mezcla el tema guardado con los valores por defecto
  const resolved = { ...DEFAULT_THEME, ...theme }

  useEffect(() => {
    const root = document.documentElement
    Object.entries(resolved).forEach(([key, value]) => {
      if (key !== 'font') {
        root.style.setProperty(`--c-${key}`, value)
      }
    })
    root.style.setProperty('--font', resolved.font)
    document.body.style.background  = resolved.bg
    document.body.style.fontFamily  = `'${resolved.font}', sans-serif`
  }, [theme])

  return resolved
}
