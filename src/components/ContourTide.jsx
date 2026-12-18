import { useEffect, useRef } from 'react'

/**
 * ContourTide (monochrome adaptation)
 * Inspired by React Bits Pro Contour Tide.
 * Subtle animated contour lines as a background layer.
 */
export default function ContourTide({ className = '', opacity = 0.22 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let w = 0
    let h = 0
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = Math.max(1, Math.floor(rect.width))
      h = Math.max(1, Math.floor(rect.height))
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      const lines = 18
      for (let i = 0; i < lines; i++) {
        const p = i / (lines - 1)
        const baseY = h * (0.12 + p * 0.82)
        const amp = 18 + p * 28
        const freq = 0.006 + p * 0.002
        const phase = t * (0.00035 + p * 0.00008) + i * 0.55
        const alpha = 0.08 + (1 - Math.abs(p - 0.5) * 1.4) * 0.18
        ctx.strokeStyle = `rgba(244,244,242,${Math.max(0.03, alpha)})`
        ctx.beginPath()
        for (let x = -20; x <= w + 20; x += 8) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.sin(x * freq * 2.2 - phase * 1.3) * (amp * 0.35) +
            Math.cos((x + t * 0.02) * 0.003 + i) * 10
          if (x === -20) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }

    const loop = (now) => {
      t = now
      draw()
      if (!reduce) raf = requestAnimationFrame(loop)
    }

    resize()
    draw()
    if (!reduce) raf = requestAnimationFrame(loop)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true" style={{ opacity }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,255,255,0.06),transparent_60%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/20 via-transparent to-[#0B0B0C]" />
    </div>
  )
}
