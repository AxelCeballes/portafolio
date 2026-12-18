import { useEffect, useRef } from 'react'

/**
 * SpectralDrape (monochrome adaptation)
 * Inspired by React Bits Pro Spectral Drape.
 * Flowing draped bands as a subtle background layer.
 */
export default function SpectralDrape({ className = '', opacity = 0.18, bands = 7 }) {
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

    const draw = (time) => {
      t = time * 0.00035
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < bands; i++) {
        const p = i / Math.max(1, bands - 1)
        const yMid = h * (0.18 + p * 0.72)
        const amp = h * (0.05 + (1 - Math.abs(p - 0.5) * 1.5) * 0.08)
        const freq = 1.2 + p * 0.8
        const speed = t * (0.8 + p * 0.25)
        const alpha = 0.05 + (1 - p) * 0.08

        ctx.beginPath()
        for (let x = -10; x <= w + 10; x += 6) {
          const nx = (x / Math.max(1, w)) * Math.PI * 2 * freq
          const y =
            yMid +
            Math.sin(nx + speed + i * 0.7) * amp +
            Math.sin(nx * 1.7 - speed * 0.8) * amp * 0.45 +
            Math.cos(nx * 0.6 + speed * 0.4) * amp * 0.25
          if (x === -10) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = `rgba(244,244,242,${alpha})`
        ctx.lineWidth = 1
        ctx.stroke()

        // soft fill drape
        ctx.lineTo(w + 10, yMid + amp * 1.6)
        ctx.lineTo(-10, yMid + amp * 1.6)
        ctx.closePath()
        ctx.fillStyle = `rgba(244,244,242,${alpha * 0.18})`
        ctx.fill()
      }
    }

    const loop = (now) => {
      draw(now)
      if (!reduce) raf = requestAnimationFrame(loop)
    }

    resize()
    draw(0)
    if (!reduce) raf = requestAnimationFrame(loop)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [bands])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true" style={{ opacity }}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C] via-transparent to-[#0B0B0C]" />
    </div>
  )
}
