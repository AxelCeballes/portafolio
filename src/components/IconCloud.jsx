import { useEffect, useRef } from 'react'

/**
 * IconCloud — React adaptation of sv-animations "Icon Cloud" (shadcn-svelte registry).
 * Original: interactive 3D tag cloud on canvas with drag + click-to-focus.
 * Icons are local monochrome Simple Icons SVGs to match the portfolio palette.
 */

const SLUGS = [
  'javascript', 'react', 'vite', 'tailwindcss', 'nodedotjs', 'express', 'mongodb',
  'git', 'github', 'docker', 'vercel', 'n8n', 'linux',
]
const DEFAULT_IMAGES = SLUGS.map((slug) => `/icons/${slug}.svg`)
const SIZE = 400

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

function rotate(icon, rotationX, rotationY) {
  const cosX = Math.cos(rotationX)
  const sinX = Math.sin(rotationX)
  const cosY = Math.cos(rotationY)
  const sinY = Math.sin(rotationY)
  const x = icon.x * cosY - icon.z * sinY
  const z = icon.x * sinY + icon.z * cosY
  return { x, y: icon.y * cosX + z * sinX, z }
}

export default function IconCloud({ images = DEFAULT_IMAGES, className = '' }) {
  const canvasRef = useRef(null)
  const dataRef = useRef({
    positions: [],
    canvases: [],
    loaded: [],
    rotation: { x: 0, y: 0 },
    dragging: false,
    last: { x: 0, y: 0 },
    mouse: { x: SIZE / 2, y: SIZE / 2 },
    target: null,
    raf: 0,
  })

  useEffect(() => {
    const data = dataRef.current
    const items = images.length ? images : []
    data.loaded = items.map(() => false)
    data.canvases = items.map((src, index) => {
      const offscreen = document.createElement('canvas')
      offscreen.width = 40
      offscreen.height = 40
      const ctx = offscreen.getContext('2d')
      if (src && ctx) {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => {
          ctx.clearRect(0, 0, 40, 40)
          ctx.beginPath()
          ctx.arc(20, 20, 20, 0, Math.PI * 2)
          ctx.closePath()
          ctx.clip()
          ctx.drawImage(img, 0, 0, 40, 40)
          data.loaded[index] = true
        }
        img.src = src
      }
      return offscreen
    })

    const count = items.length || 20
    const offset = 2 / count
    const increment = Math.PI * (3 - Math.sqrt(5))
    const positions = []
    for (let i = 0; i < count; i += 1) {
      const y = i * offset - 1 + offset / 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const phi = i * increment
      positions.push({
        x: Math.cos(phi) * r * 100,
        y: y * 100,
        z: Math.sin(phi) * r * 100,
        id: i,
      })
    }
    data.positions = positions
    data.rotation = { x: 0, y: 0 }
    data.mouse = { x: SIZE / 2, y: SIZE / 2 }
    data.target = null
    data.dragging = false

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY)
      const dx = data.mouse.x - centerX
      const dy = data.mouse.y - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)
      const speed = 0.003 + (distance / maxDistance) * 0.01

      if (data.target) {
        const elapsed = performance.now() - data.target.startTime
        const progress = Math.min(1, elapsed / data.target.duration)
        const eased = easeOutCubic(progress)
        data.rotation = {
          x: data.target.startX + (data.target.x - data.target.startX) * eased,
          y: data.target.startY + (data.target.y - data.target.startY) * eased,
        }
        if (progress >= 1) data.target = null
      } else if (!data.dragging && !reduce) {
        data.rotation = {
          x: data.rotation.x + (dy / canvas.height) * speed,
          y: data.rotation.y + (dx / canvas.width) * speed,
        }
      }

      data.positions.forEach((icon, index) => {
        const rotated = rotate(icon, data.rotation.x, data.rotation.y)
        const scale = (rotated.z + 200) / 300
        const opacity = Math.max(0.2, Math.min(1, (rotated.z + 150) / 200))
        ctx.save()
        ctx.translate(centerX + rotated.x, centerY + rotated.y)
        ctx.scale(scale, scale)
        ctx.globalAlpha = opacity
        if (data.canvases[index] && data.loaded[index]) {
          ctx.drawImage(data.canvases[index], -20, -20, 40, 40)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, 20, 0, Math.PI * 2)
          ctx.fillStyle = '#242428'
          ctx.fill()
          ctx.fillStyle = '#F4F4F2'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.font = '16px monospace'
          ctx.fillText(String(icon.id + 1), 0, 0)
        }
        ctx.restore()
      })
      data.raf = requestAnimationFrame(animate)
    }
    animate()

    return () => cancelAnimationFrame(data.raf)
  }, [images])

  const getPoint = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  const onPointerDown = (event) => {
    const data = dataRef.current
    const canvas = canvasRef.current
    const point = getPoint(event)
    try { canvas.setPointerCapture?.(event.pointerId) } catch { /* synthetic pointers */ }

    for (const icon of data.positions) {
      const rotated = rotate(icon, data.rotation.x, data.rotation.y)
      const screenX = canvas.width / 2 + rotated.x
      const screenY = canvas.height / 2 + rotated.y
      const scale = (rotated.z + 200) / 300
      const radius = 20 * scale
      const dx = point.x - screenX
      const dy = point.y - screenY
      if (dx * dx + dy * dy < radius * radius) {
        const targetX = -Math.atan2(icon.y, Math.sqrt(icon.x * icon.x + icon.z * icon.z))
        const targetY = Math.atan2(icon.x, icon.z)
        const distance = Math.sqrt(
          Math.pow(targetX - data.rotation.x, 2) + Math.pow(targetY - data.rotation.y, 2),
        )
        data.target = {
          x: targetX,
          y: targetY,
          startX: data.rotation.x,
          startY: data.rotation.y,
          startTime: performance.now(),
          duration: Math.min(2000, Math.max(800, distance * 1000)),
        }
        return
      }
    }
    data.dragging = true
    data.last = { x: event.clientX, y: event.clientY }
  }

  const onPointerMove = (event) => {
    const data = dataRef.current
    data.mouse = getPoint(event)
    if (data.dragging) {
      data.rotation = {
        x: data.rotation.x + (event.clientY - data.last.y) * 0.002,
        y: data.rotation.y + (event.clientX - data.last.x) * 0.002,
      }
      data.last = { x: event.clientX, y: event.clientY }
    }
  }

  const onPointerUp = (event) => {
    const canvas = canvasRef.current
    dataRef.current.dragging = false
    try { canvas.releasePointerCapture?.(event.pointerId) } catch { /* synthetic pointers */ }
  }

  return (
    <canvas
      ref={canvasRef}
      width={SIZE}
      height={SIZE}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      className={`block h-auto w-full max-w-[400px] cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
      aria-label="Nube interactiva de tecnologías"
      data-cursor="DRAG"
    />
  )
}
