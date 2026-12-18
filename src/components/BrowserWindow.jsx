import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * BrowserWindow — local monochrome adaptation of React Bits Pro "Browser Window".
 * Navigates through a list of project pages/screenshots with animated transitions.
 */
export default function BrowserWindow({
  pages = [],
  url = 'alastack.online',
  title = 'Alastack',
  image = '',
  imageAlt = '',
  href = '',
  note = '',
}) {
  const slides = pages.length
    ? pages
    : [{ url, title, image, imageAlt, href, note }]
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const current = slides[active] || slides[0]

  const go = (delta) => {
    setActive((i) => (i + delta + slides.length) % slides.length)
  }

  return (
    <div className="border border-[#242428] bg-[#111113] shadow-[0_24px_90px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3 border-b border-[#242428] bg-[#141416] px-4 py-3">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3f]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex w-full max-w-md items-center gap-2 border border-[#242428] bg-[#0B0B0C] px-3 py-1.5">
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-[#666]">https://</span>
            <span className="truncate font-mono text-[10px] tracking-[0.02em] text-[#9E9EA4]" title={current.url}>
              {current.url}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            className="inline-flex h-7 w-7 items-center justify-center border border-[#242428] text-[#9E9EA4] transition hover:border-[#D4D4D8] hover:text-[#F4F4F2]"
            aria-label="Página anterior"
            data-cursor="ANTERIOR"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            className="inline-flex h-7 w-7 items-center justify-center border border-[#242428] text-[#9E9EA4] transition hover:border-[#D4D4D8] hover:text-[#F4F4F2]"
            aria-label="Página siguiente"
            data-cursor="SIGUIENTE"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0B0C]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href={current.href || '#'}
              target={current.href ? '_blank' : undefined}
              rel={current.href ? 'noreferrer' : undefined}
              className="group relative block h-full w-full"
              data-cursor="LINK"
              tabIndex={current.href ? 0 : -1}
              aria-label={current.href ? `Abrir ${current.title}` : undefined}
            >
              {current.image ? (
                <img
                  src={current.image}
                  alt={current.imageAlt || `Vista de ${current.title}`}
                  className="h-full w-full object-cover grayscale contrast-110 brightness-[0.72] transition duration-700 group-hover:scale-[1.01] group-hover:brightness-[0.82]"
                  loading={active === 0 ? 'eager' : 'lazy'}
                />
              ) : (
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#1b1b1e_0%,#0b0b0c_55%,#1a1a1d_100%)]" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/80 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA4]">
                  {current.note || 'Proyecto destacado'}
                </p>
                <p className="mt-2 font-display text-2xl font-bold uppercase leading-none tracking-[-0.03em] text-[#F4F4F2] sm:text-4xl">
                  {current.title}
                </p>
              </div>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242428] bg-[#141416] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Proyectos del navegador">
          {slides.map((slide, i) => (
            <button
              key={`${slide.title}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Ver ${slide.title}`}
              onClick={() => setActive(i)}
              className={`h-1.5 transition-all ${
                i === active ? 'w-8 bg-[#F4F4F2]' : 'w-3 bg-[#3a3a3f] hover:bg-[#9E9EA4]'
              }`}
              data-cursor={slide.title}
            />
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666]">
            {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          {current.href ? (
            <a
              href={current.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:text-[#F4F4F2]"
              data-cursor="LINK"
            >
              Abrir sitio
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}
