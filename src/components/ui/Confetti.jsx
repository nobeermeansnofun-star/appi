// ─────────────────────────────────────────────
// Confetti.jsx — Animación de confeti al completar tarea
// ─────────────────────────────────────────────

import { useEffect, useRef } from 'react'

export default function Confetti({ on }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!on || !ref.current) return

    const canvas = ref.current
    const ctx    = canvas.getContext('2d')
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight

    const accent = getComputedStyle(document.documentElement)
      .getPropertyValue('--c-accent').trim() || '#C6F135'

    const pieces = Array.from({ length: 60 }, () => ({
      x:   Math.random() * canvas.width,
      y:   -20,
      vx:  (Math.random() - 0.5) * 6,
      vy:  Math.random() * 5 + 2,
      col: [accent, accent + '88', '#ffffff', '#ffffff44'][Math.floor(Math.random() * 4)],
      sz:  Math.random() * 8 + 3,
      rot: Math.random() * 360,
      vr:  (Math.random() - 0.5) * 8,
    }))

    let frame

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pieces.forEach((p) => {
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rot * Math.PI) / 180)
        ctx.fillStyle = p.col
        ctx.fillRect(-p.sz / 2, -p.sz / 2, p.sz, p.sz)
        ctx.restore()
        p.x   += p.vx
        p.y   += p.vy
        p.rot += p.vr
      })
      frame = requestAnimationFrame(draw)
    }

    draw()
    const t = setTimeout(() => cancelAnimationFrame(frame), 2500)
    return () => { cancelAnimationFrame(frame); clearTimeout(t) }
  }, [on])

  if (!on) return null

  return (
    <canvas
      ref={ref}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 999 }}
    />
  )
}
