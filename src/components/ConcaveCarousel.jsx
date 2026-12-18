import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * ConcaveCarousel (adapted for monochrome portfolio)
 * Inspired by React Bits Pro Concave Carousel.
 * Shows project visuals in a curved/concave gallery.
 */
export default function ConcaveCarousel({ items = [], autoPlay = true, interval = 3200 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = items.length
  const safeIndex = total ? ((index % total) + total) % total : 0
  const timer = useRef(null)

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return
    timer.current = window.setInterval(() => setIndex((i) => i + 1), interval)
    return () => window.clearInterval(timer.current)
  }, [autoPlay, paused, total, interval])

  const visible = useMemo(() => {
    if (!total) return []
    const offsets = [-2, -1, 0, 1, 2]
    return offsets.map((offset) => {
      const i = ((safeIndex + offset) % total + total) % total
      return { offset, item: items[i], key: `${i}-${offset}` }
    })
  }, [items, safeIndex, total])

  if (!total) return null

  const go = (dir) => setIndex((i) => i + dir)

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Galería curva de proyectos"
    >
      <div className="relative mx-auto flex h-[300px] items-center justify-center overflow-hidden sm:h-[380px] md:h-[460px]" style={{ perspective: '1200px' }}>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B0B0C] to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B0B0C] to-transparent md:w-28" />
        {visible.map(({ offset, item }) => {
          const abs = Math.abs(offset)
          const active = offset === 0
          const x = offset * 210
          const z = -abs * 180
          const rotateY = offset * -28
          const scale = active ? 1 : abs === 1 ? 0.82 : 0.68
          const opacity = abs > 2 ? 0 : active ? 1 : abs === 1 ? 0.55 : 0.25
          return (
            <motion.button
              key={`${item.name}-${offset}`}
              type="button"
              onClick={() => (active ? null : go(offset))}
              className="absolute left-1/2 top-1/2 origin-center overflow-hidden border border-[#242428] bg-[#141416] text-left shadow-[0_20px_80px_rgba(0,0,0,.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={{ width: 'min(72vw, 420px)', aspectRatio: '4 / 5', cursor: active ? 'default' : 'pointer' }}
              animate={{ x: `calc(-50% + ${x}px)`, y: '-50%', z, rotateY, scale, opacity }}
              transition={{ type: 'spring', stiffness: 180, damping: 24, mass: 0.8 }}
              aria-label={active ? `${item.name} (activo)` : `Ver ${item.name}`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[.04] to-transparent" />
              <div className="flex h-full flex-col justify-between p-5 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[.2em] text-[#9E9EA4]">{item.index}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-[#9E9EA4]">{item.year}</span>
                </div>
                <div className="space-y-4">
                  {/* REEMPLAZAR IMAGEN/VIDEO AQUI: miniatura real del proyecto */}
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#242428] bg-[#0B0B0C]">
                    {item.image ? (
                      <img src={item.image} alt={`Vista de ${item.name}`} className="absolute inset-0 h-full w-full object-cover grayscale contrast-110 brightness-75 transition duration-500" loading="lazy" />
                    ) : (
                      <div className="absolute inset-0 bg-[linear-gradient(135deg,#1b1b1e_0%,#0b0b0c_55%,#1a1a1d_100%)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/20 to-transparent" />
                    <div className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,transparent,transparent_39px,rgba(255,255,255,.04)_40px),repeating-linear-gradient(0deg,transparent,transparent_39px,rgba(255,255,255,.04)_40px)]" />
                    <div className="absolute inset-0 flex items-end p-4">
                      <span className="font-display text-[clamp(1.4rem,3.5vw,2.8rem)] font-semibold uppercase leading-[.9] tracking-[-.03em] text-[#F4F4F2] drop-shadow-[0_2px_16px_rgba(0,0,0,.8)]">{item.short || item.name}</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#9E9EA4]">{item.type}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold uppercase leading-none tracking-[-.02em] text-[#F4F4F2] md:text-3xl">{item.name}</h3>
                  </div>
                </div>
              </div>
              {active && <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/25" />}
            </motion.button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#242428] pt-4">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} className="inline-flex h-10 w-10 items-center justify-center border border-[#242428] bg-[#141416] text-[#F4F4F2] transition hover:border-[#D4D4D8] hover:text-white" aria-label="Proyecto anterior">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
          </button>
          <button type="button" onClick={() => go(1)} className="inline-flex h-10 w-10 items-center justify-center border border-[#242428] bg-[#141416] text-[#F4F4F2] transition hover:border-[#D4D4D8] hover:text-white" aria-label="Proyecto siguiente">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>
          </button>
        </div>
        <div className="min-w-0 text-right">
          <p className="truncate font-display text-lg font-semibold uppercase tracking-[-.01em] text-[#F4F4F2]">{items[safeIndex]?.name}</p>
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#9E9EA4]">{String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</p>
        </div>
      </div>
    </div>
  )
}
