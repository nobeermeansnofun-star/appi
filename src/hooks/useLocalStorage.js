// ─────────────────────────────────────────────
// useLocalStorage.js
// Hook que sincroniza estado con localStorage.
// Usalo igual que useState: const [val, setVal] = useLocalStorage('key', default)
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react'

export default function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : defaultValue
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage lleno o modo privado
    }
  }, [key, value])

  return [value, setValue]
}
