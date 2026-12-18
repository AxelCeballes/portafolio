import { useEffect, useMemo, useState } from 'react'

/**
 * CardSwap (Bencho, MIT) — adapted to portfolio tokens.
 * Stacked project cards with click/auto swap.
 *
 * Token mapping (local to component):
 * --fill-on   -> #F4F4F2 (primary ink / active)
 * --fill-slab -> #141416 (card slab surface)
 * --t         -> 520ms   (motion timing)
 */
const DEFAULT_ITEMS = []

export default function CardSwap({
  items = DEFAULT_ITEMS,
  autoPlay = true,
  interval = 3600,
}) {
  const safeItems = useMemo(() => items.filter(Boolean), [items])
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const total = safeItems.length
  const current = total ? ((active % total) + total) % total : 0

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return undefined
    const id = window.setInterval(() => setActive((i) => i + 1), interval)
    return () => window.clearInterval(id)
  }, [autoPlay, paused, total, interval])

  if (!total) return null

  const go = (next) => setActive(((next % total) + total) % total)
  const next = () => go(current + 1)
  const prev = () => go(current - 1)

  // Visible stack: front + next 2
  const stack = [0, 1, 2].map((offset) => {
    const idx = (current + offset) % total
    return { item: safeItems[idx], idx, offset }
  })

  const activeItem = safeItems[current]

  return (
    <div
      className="w-full"
      style={{
        /* local token mapping */
        ['--fill-on']: '#F4F4F2',
        ['--fill-slab']: '#141416',
        ['--t']: '520ms',
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Galería de proyectos"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-end">
        <div className="min-w-0">
          <p className="section-label">Proyecto seleccionado</p>
          <div className="mt-5 flex items-baseline gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9EA4]">
              {activeItem.index || String(current + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-10 bg-[#242428]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9EA4]">
              {activeItem.year}
            </span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(2rem,5vw,4.2rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--fill-on)]">
            {activeItem.name}
          </h3>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA4]">
            {activeItem.type}
          </p>
          {activeItem.desc ? (
            <p className="mt-5 max-w-md text-sm leading-7 text-[#9E9EA4]">{activeItem.desc}</p>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#242428] bg-[var(--fill-slab)] text-[var(--fill-on)] transition duration-300 hover:border-[#D4D4D8]"
              aria-label="Proyecto anterior"
              data-cursor="LINK"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#242428] bg-[var(--fill-slab)] text-[var(--fill-on)] transition duration-300 hover:border-[#D4D4D8]"
              aria-label="Proyecto siguiente"
              data-cursor="LINK"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>
            </button>
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA4]">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {safeItems.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => go(i)}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition duration-300 ${
                  i === current
                    ? 'border-[#F4F4F2] bg-[#F4F4F2] text-[#0B0B0C]'
                    : 'border-[#242428] bg-transparent text-[#9E9EA4] hover:border-[#D4D4D8] hover:text-[#F4F4F2]'
                }`}
                aria-pressed={i === current}
                aria-label={`Ver ${item.name}`}
                data-cursor="LINK"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px]">
            {stack
              .slice()
              .reverse()
              .map(({ item, idx, offset }) => {
                const isFront = offset === 0
                const x = offset * 18
                const y = offset * 18
                const scale = 1 - offset * 0.035
                const opacity = offset === 0 ? 1 : offset === 1 ? 0.55 : 0.28
                return (
                  <button
                    key={`${item.name}-${idx}`}
                    type="button"
                    onClick={() => (isFront ? next() : go(idx))}
                    className="absolute inset-0 overflow-hidden border border-[#242428] bg-[var(--fill-slab)] text-left shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
                    style={{
                      transform: `translate(${x}px, ${y}px) scale(${scale})`,
                      transformOrigin: 'right bottom',
                      opacity,
                      zIndex: 10 - offset,
                      transition: `transform var(--t) cubic-bezier(0.22,1,0.36,1), opacity var(--t) ease, border-color 300ms ease`,
                    }}
                    aria-label={isFront ? `Siguiente proyecto (${item.name})` : `Ver ${item.name}`}
                    data-cursor={isFront ? 'VIEW' : 'LINK'}
                  >
                    <div className="absolute inset-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={`Captura de ${item.name}`}
                          className="h-full w-full object-cover grayscale contrast-110 brightness-[0.72]"
                          loading={isFront ? 'eager' : 'lazy'}
                          draggable="false"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-[linear-gradient(135deg,#1b1b1e_0%,#0b0b0c_55%,#1a1a1d_100%)]" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/20 to-transparent" />
                    </div>

                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-6">
                      <span className="border border-[#3a3a3f] bg-[#0B0B0C]/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8] backdrop-blur-sm">
                        {item.index || String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8]">
                        {item.year}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA4]">{item.type}</p>
                      <p className="mt-2 max-w-[90%] font-display text-[clamp(1.5rem,3.4vw,2.8rem)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[var(--fill-on)]">
                        {item.name}
                      </p>
                    </div>
                  </button>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}
