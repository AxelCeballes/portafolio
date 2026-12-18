import { useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * AlbumRail (adapted for monochrome portfolio)
 * Inspired by React Bits Pro Album Rail.
 * Horizontal rail of featured project "albums".
 */
export default function AlbumRail({ items = [] }) {
  const railRef = useRef(null)

  const scrollBy = (dir) => {
    const el = railRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.75, 520)
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#9E9EA4]">Desliza / explora</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => scrollBy(-1)} className="inline-flex h-10 w-10 items-center justify-center border border-[#242428] bg-[#141416] text-[#F4F4F2] transition hover:border-[#D4D4D8] hover:text-white" aria-label="Desplazar a la izquierda">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 12H5m0 0 6-6m-6 6 6 6"/></svg>
          </button>
          <button type="button" onClick={() => scrollBy(1)} className="inline-flex h-10 w-10 items-center justify-center border border-[#242428] bg-[#141416] text-[#F4F4F2] transition hover:border-[#D4D4D8] hover:text-white" aria-label="Desplazar a la derecha">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto pb-4 [scrollbar-width:thin] [scrollbar-color:#242428_transparent] snap-x snap-mandatory"
        style={{ WebkitOverflowScrolling: 'touch' }}
        aria-label="Rail de proyectos destacados"
      >
        {items.map((item, i) => {
          const Tag = item.href ? motion.a : motion.div
          const linkProps = item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
            <Tag
              key={item.name}
              {...linkProps}
              className="group relative flex w-[78vw] min-w-[260px] max-w-[360px] shrink-0 snap-start flex-col border border-[#242428] bg-[#141416] text-left transition duration-300 hover:border-[#D4D4D8]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              data-cursor="VIEW"
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b border-[#242428] bg-[#0B0B0C]">
                {/* REEMPLAZAR IMAGEN/VIDEO AQUI: portada real del proyecto */}
                {item.image ? (
                  <img src={item.image} alt={`Portada de ${item.name}`} className="absolute inset-0 h-full w-full object-cover grayscale contrast-110 brightness-[.62] transition duration-700 group-hover:scale-[1.03] group-hover:brightness-[.78]" loading="lazy" />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.03),transparent_35%),linear-gradient(135deg,#1a1a1c_0%,#0b0b0c_55%,#171719_100%)] transition duration-500 group-hover:scale-[1.02]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/25 to-transparent" />
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:32px_32px]" />
                <div className="absolute left-4 top-4 flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-[#D4D4D8]">{item.index}</span>
                  <span className="h-px w-8 bg-[#D4D4D8]/50" />
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-[#D4D4D8]">{item.year}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-[2.2rem] font-bold uppercase leading-[.86] tracking-[-.03em] text-[#F4F4F2] drop-shadow-[0_2px_18px_rgba(0,0,0,.85)] sm:text-[2.8rem]">
                    {item.short || item.name}
                  </p>
                </div>
                <div className="absolute right-4 top-4 font-mono text-[10px] uppercase tracking-[.16em] text-[#D4D4D8] transition group-hover:text-white">
                  {item.href ? 'Abrir ↗' : 'Proyecto'}
                </div>
              </div>

              <div className="flex min-h-[150px] flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#9E9EA4]">{item.type}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-[-.01em] text-[#F4F4F2]">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9E9EA4]">{item.desc}</p>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-2">
                  {(item.tags || []).map((tag) => (
                    <span key={tag} className="font-mono text-[10px] uppercase tracking-[.12em] text-[#9E9EA4]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Tag>
          )
        })}
      </div>
    </div>
  )
}
