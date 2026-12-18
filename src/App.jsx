import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Copy, Github, Instagram, Linkedin, Mail, Menu, X } from 'lucide-react'
import { LINKS, NAV, PROJECTS, RIBBON_ROWS } from './data.js'
import ContactClosingSection from './ContactClosingSection.jsx'
import CardSwap from './components/CardSwap.jsx'
import RoundCarousel from './components/RoundCarousel.jsx'
import ElasticLettering from './components/ElasticLettering.jsx'
import ContourTide from './components/ContourTide.jsx'
import RibbonType from './components/RibbonType.jsx'
import ArcList from './components/ArcList.jsx'
import BrowserWindow from './components/BrowserWindow.jsx'
import SpectralDrape from './components/SpectralDrape.jsx'
import NowPlaying from './components/NowPlaying.jsx'
import FileTree from './components/FileTree.jsx'
import IconCloud from './components/IconCloud.jsx'

const ease = [0.22, 1, 0.36, 1]
const CV_URL = '/cv/CV-Axel-Omar-Ceballes.pdf'

const Reveal = ({ children, className = '', delay = 0, y = 20 }) => {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

const SectionTitle = ({ index, label, title, right }) => (
  <Reveal className="mb-10 border-t border-[#242428] pt-8 md:mb-14">
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="section-label">{index} / {label}</p>
        <h2 className="mt-4 font-display text-[clamp(2.6rem,8vw,6.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#F4F4F2]">
          {title}
        </h2>
      </div>
      {right && <div className="max-w-sm text-sm leading-7 text-[#9E9EA4]">{right}</div>}
    </div>
    <motion.div
      className="mt-8 h-px w-full origin-left bg-[#242428]"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 1, ease }}
      aria-hidden="true"
    />
  </Reveal>
)

function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const state = useRef({ x: -100, y: -100, dx: -100, dy: -100, rx: -100, ry: -100, raf: 0, ready: false })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine) return undefined

    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current
    if (!dot || !ring || !label) return undefined

    const setLabel = (text) => {
      label.textContent = text || ''
      ring.classList.toggle('is-label', !!text)
    }

    const onMove = (e) => {
      const s = state.current
      const first = !s.ready
      s.x = e.clientX
      s.y = e.clientY
      if (first) {
        s.dx = s.x
        s.dy = s.y
        s.rx = s.x
        s.ry = s.y
        s.ready = true
      }
      dot.classList.add('visible')
      ring.classList.add('visible')
      label.classList.add('visible')
    }
    const onLeave = () => {
      dot.classList.remove('visible')
      ring.classList.remove('visible')
      label.classList.remove('visible')
      state.current.ready = false
    }

    const bindHoverables = () => {
      const nodes = document.querySelectorAll('a, button, [data-cursor]')
      nodes.forEach((el) => {
        if (el.dataset.cursorBound === '1') return
        el.dataset.cursorBound = '1'
        el.addEventListener('mouseenter', () => {
          ring.classList.add('is-hover')
          const c = el.getAttribute('data-cursor')
          if (c) setLabel(c)
        })
        el.addEventListener('mouseleave', () => {
          ring.classList.remove('is-hover')
          el.style.transform = ''
          setLabel('')
        })
        if (el.hasAttribute('data-magnetic') && !reduce) {
          el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect()
            const x = (e.clientX - (r.left + r.width / 2)) * 0.2
            const y = (e.clientY - (r.top + r.height / 2)) * 0.2
            el.style.transform = `translate(${x}px, ${y}px)`
          })
        }
      })
    }

    bindHoverables()
    const mo = new MutationObserver(bindHoverables)
    mo.observe(document.body, { childList: true, subtree: true })

    const tick = () => {
      const s = state.current
      if (s.ready) {
        s.dx += (s.x - s.dx) * (reduce ? 1 : 0.35)
        s.dy += (s.y - s.dy) * (reduce ? 1 : 0.35)
        s.rx += (s.x - s.rx) * (reduce ? 1 : 0.14)
        s.ry += (s.y - s.ry) * (reduce ? 1 : 0.14)
        dot.style.transform = `translate3d(${s.dx}px, ${s.dy}px, 0) translate(-50%, -50%)`
        ring.style.transform = `translate3d(${s.rx}px, ${s.ry}px, 0) translate(-50%, -50%)`
        label.style.transform = `translate3d(${s.rx}px, ${s.ry}px, 0) translate(-50%, calc(-50% + 28px))`
      }
      s.raf = requestAnimationFrame(tick)
    }
    state.current.raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      mo.disconnect()
      cancelAnimationFrame(state.current.raf)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white opacity-0 transition-opacity duration-200 [&.visible]:opacity-100" style={{ transform: 'translate3d(-100px,-100px,0) translate(-50%,-50%)' }} />
      <div ref={ringRef} className="cursor-ring absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 opacity-0 transition-[opacity,width,height,background-color,border-color] duration-200 [&.visible]:opacity-100 [&.is-hover]:h-14 [&.is-hover]:w-14 [&.is-hover]:bg-white/5 [&.is-label]:h-20 [&.is-label]:w-20 [&.is-label]:border-white/70" style={{ transform: 'translate3d(-100px,-100px,0) translate(-50%,-50%)' }} />
      <div ref={labelRef} className="cursor-label absolute left-0 top-0 font-mono text-[9px] uppercase tracking-[0.16em] text-white opacity-0 transition-opacity duration-200 [&.visible]:opacity-100" style={{ transform: 'translate3d(-100px,-100px,0) translate(-50%, calc(-50% + 28px))' }} />
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  useEffect(() => {
    if (!copied) return undefined
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = LINKS.email
      ta.style.position = 'absolute'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
  }

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F4F4F2]">
      <div className="grain" />
      <CustomCursor />

      <header className="sticky top-0 z-50 border-b border-[#242428] bg-[#0B0B0C]/88 backdrop-blur-md">
        <div className="container-shell flex h-[72px] items-center justify-between gap-4">
          <a href="#top" className="inline-flex shrink-0 items-center gap-2 font-display text-[1.6rem] font-bold uppercase leading-none tracking-[-0.03em] text-[#F4F4F2]" aria-label="Ir al inicio" data-cursor="LINK">
            <img src="/logo.png" alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" aria-hidden="true" />
            <span>AXL<span className="text-[#9E9EA4]">.</span></span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA4] transition hover:text-[#F4F4F2]" data-cursor="LINK">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href={LINKS.alastack} target="_blank" rel="noreferrer" className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:text-[#F4F4F2] xl:inline-flex" data-cursor="LINK">
              Alastack ↗
            </a>
            <a
              href={CV_URL}
              download
              className="inline-flex h-10 items-center gap-2 border border-[#F4F4F2] bg-[#F4F4F2] px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0B0B0C] transition hover:bg-[#D4D4D8] sm:px-4"
              data-cursor="CV"
              data-magnetic
            >
              <span className="hidden sm:inline">Descargar CV</span>
              <span className="sm:hidden">CV PDF</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#242428] text-[#F4F4F2] transition hover:border-[#D4D4D8] lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div id="mobile-nav" className="border-t border-[#242428] bg-[#0B0B0C] lg:hidden">
            <nav className="container-shell flex flex-col py-4" aria-label="Móvil">
              {NAV.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="border-b border-[#242428] py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA4] transition hover:text-[#F4F4F2]">
                  {label}
                </a>
              ))}
              <a href={LINKS.alastack} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA4] transition hover:text-[#F4F4F2]">
                Alastack ↗
              </a>
            </nav>
          </div>
        )}
      </header>
      <main id="top">
        <section className="relative overflow-hidden border-b border-[#242428]">
          <ContourTide opacity={0.2} />
          <div className="container-shell relative z-10 grid min-h-[calc(100svh-72px)] gap-10 py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:items-end lg:py-16">
            <div className="flex flex-col justify-end">
              <Reveal>
                <p className="section-label">Portfolio / 2026 / Merlo, Buenos Aires</p>
              </Reveal>

              <div className="mt-6">
                <ElasticLettering
                  text="AXEL OMAR CEBALLES"
                  as="h1"
                  className="font-display text-[clamp(3.4rem,10.5vw,9.2rem)] font-bold uppercase leading-[0.84] tracking-[-0.055em] text-[#F4F4F2]"
                />
              </div>

              <Reveal delay={0.16} className="mt-8 max-w-2xl">
                <p className="text-base leading-8 text-[#9E9EA4] sm:text-lg">
                  Desarrollador Full Stack MERN, creador de soluciones web e IA en Alastack.
                  También trabajo como Community Manager y editor de video.
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9EA4]">
                  22 años · Entry-level Full Stack / IT Support / Help Desk
                </p>
              </Reveal>

              <Reveal delay={0.22} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={LINKS.alastack} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 border-b border-[#F4F4F2]/40 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F4F2] transition hover:border-white" data-cursor="LINK">
                  alastack.online
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 border-b border-[#3a3a3f] pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA4] transition hover:border-[#F4F4F2] hover:text-[#F4F4F2]" data-cursor="LINK">
                  @alastack
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </Reveal>

              <Reveal delay={0.28} className="mt-10 flex flex-wrap items-center gap-4">
                <a href="#proyectos" className="inline-flex h-12 items-center gap-3 border border-[#F4F4F2] bg-[#F4F4F2] px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B0B0C] transition hover:bg-[#D4D4D8]" data-magnetic data-cursor="LINK">
                  Ver proyectos
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={CV_URL} download className="inline-flex h-12 items-center gap-3 border border-[#242428] px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4F4F2] transition hover:border-[#D4D4D8] hover:text-white" data-magnetic data-cursor="CV">
                  Descargar CV
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="lg:border-l lg:border-[#242428] lg:pl-10">
              <div className="space-y-8">
                <div>
                  <p className="section-label">Perfil</p>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-[#9E9EA4]">
                    Producto, web, automatización, soporte y comunicación digital. Community Manager y editor de video. Busco sumar valor con ejecución clara.
                  </p>
                </div>
                <div className="grid gap-3 border-t border-[#242428] pt-6">
                  {[
                    ['GitHub', LINKS.github, <Github key="g" className="h-4 w-4" />],
                    ['LinkedIn', LINKS.linkedin, <Linkedin key="l" className="h-4 w-4" />],
                    ['Email', `mailto:${LINKS.email}`, <Mail key="m" className="h-4 w-4" />],
                  ].map(([label, href, icon]) => (
                    <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'} className="group flex items-center justify-between border-b border-[#242428] py-3 text-sm text-[#9E9EA4] transition hover:text-[#F4F4F2]" data-cursor="LINK">
                      <span className="inline-flex items-center gap-3">{icon}<span>{label}</span></span>
                      <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <div className="border-t border-[#242428] pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA4]">Base</p>
                  <p className="mt-3 text-sm leading-7 text-[#F4F4F2]">React / Node.js / MongoDB / n8n / IA / Soporte IT</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="proyectos" className="py-20 sm:py-24 lg:py-28">
          <div className="container-shell">
            <SectionTitle
              index="01"
              label="Proyectos seleccionados"
              title={<>Trabajo<br /><span className="text-[#9E9EA4]">real.</span></>}
              right={<p>Productos, herramientas y prototipos. Menos discurso, más ejecución.</p>}
            />

            {/* Proyectos: browser window centrado con navegación entre capturas */}
            <Reveal className="border-t border-[#242428] pt-10">
              <div className="mx-auto w-full max-w-5xl">
                <BrowserWindow
                  pages={PROJECTS.map((p) => ({
                    url: p.demo ? 'www.alastack.online' : (p.github ? p.github.replace('https://', '') : 'proyecto'),
                    title: p.name,
                    image: p.image,
                    imageAlt: `Captura de ${p.name}`,
                    href: p.demo || p.github || '',
                    note: p.type,
                  }))}
                />
              </div>
            </Reveal>

            {/* Resto de proyectos */}
            <Reveal className="mt-16 border-t border-[#242428] pt-10">
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="section-label">Más proyectos</p>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#9E9EA4]">Cada captura corresponde a su proyecto real.</p>
                </div>
              </div>
              <CardSwap
                items={PROJECTS.filter((p) => p.name !== 'Alastack').map((p) => ({ ...p }))}
              />
            </Reveal>

            <Reveal className="mt-14 border-t border-[#242428] pt-10">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="section-label">Vista circular</p>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-[#9E9EA4]">Arrastrá para explorar.</p>
                </div>
              </div>
              <div className="h-[420px] w-full overflow-hidden border border-[#242428] bg-[#0B0B0C] sm:h-[520px]">
                <RoundCarousel
                  images={PROJECTS.map((p) => ({ src: p.image, alt: p.name }))}
                  imageWidth={280}
                  imageHeight={360}
                  spacing={2.6}
                  speed={5}
                  tilt={-8}
                  perspective={2600}
                  cornerRadius={0}
                  background="transparent"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {PROJECTS.filter((p) => p.github).map((p) => (
                  <a
                    key={p.name}
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:text-[#F4F4F2]"
                    data-cursor="LINK"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    {p.name} ↗
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="habilidades" className="py-20 sm:py-24 lg:py-28">
          <div className="container-shell">
            <SectionTitle
              index="02"
              label="Habilidades"
              title={<>Stack<br /><span className="text-[#9E9EA4]">y criterio.</span></>}
              right={<p>Desarrollo, automatización, IT y comunicación visual en un mismo perfil.</p>}
            />
          </div>
          <Reveal>
            <RibbonType rows={RIBBON_ROWS} />
          </Reveal>

          <div className="container-shell mt-10 sm:mt-14">
            <Reveal>
              <ArcList
                label="Capacidades"
                title="Lo que hago"
                items={[
                  { label: 'Desarrollo Full Stack', note: 'React / Node / MongoDB' },
                  { label: 'Automatizaciones con IA', note: 'n8n / APIs / flujos' },
                  { label: 'Soporte IT / Help Desk', note: 'Hardware / sistemas' },
                  { label: 'Community Manager', note: 'Contenido / estrategia' },
                  { label: 'Edición de video', note: 'Piezas digitales' },
                ]}
              />
            </Reveal>

            <Reveal className="mt-14 border-t border-[#242428] pt-10">
              <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
                <div className="min-w-0">
                  <p className="section-label">Tecnologías</p>
                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F4F2] sm:text-4xl">
                    Stack en órbita.
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-[#9E9EA4]">
                    JavaScript, React, Node.js, Express, MongoDB, Tailwind, Vite, Git, GitHub, Docker, Vercel, n8n y Linux.
                    Arrastrá para girar la nube o tocá un ícono para enfocarlo.
                  </p>
                </div>
                <div className="flex min-w-0 justify-center overflow-hidden border border-[#242428] bg-[#0B0B0C] p-4 sm:p-6">
                  <IconCloud />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <section id="perfil" className="py-20 sm:py-24 lg:py-28 print-surface">
          <div className="container-shell">
            <SectionTitle
              index="03"
              label="CV / Perfil"
              title={<>Perfil<br /><span className="text-[#9E9EA4]">profesional.</span></>}
              right={<p>Resumen corto. El detalle completo está en el CV descargable.</p>}
            />

            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:gap-12">
              <Reveal className="min-w-0">
                <div className="border border-[#242428] bg-[#111113] p-6 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4F4F2]">Axel Omar Ceballes</p>
                  <p className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F4F2]">
                    Full Stack<br /><span className="text-[#9E9EA4]">Web Developer.</span>
                  </p>
                  <p className="mt-5 max-w-md text-sm leading-7 text-[#9E9EA4]">
                    MERN · Automatización con IA · Soporte IT · Community Manager y edición de video.
                    Merlo, Buenos Aires (AR).
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={CV_URL}
                      download
                      className="inline-flex h-12 items-center gap-3 border border-[#F4F4F2] bg-[#F4F4F2] px-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0B0B0C] transition hover:bg-[#D4D4D8]"
                      data-cursor="CV"
                      data-magnetic
                    >
                      Descargar CV
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="no-print inline-flex h-12 items-center gap-3 border border-[#242428] px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:border-[#D4D4D8] hover:text-[#F4F4F2]"
                      data-cursor="LINK"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {copied ? 'Email copiado' : 'Copiar email'}
                    </button>
                  </div>

                  <div className="mt-8 border-t border-[#242428] pt-6">
                    <p className="section-label">Hitos clave</p>
                    <ul className="mt-4 space-y-3">
                      {[
                        'Fundador y Desarrollador en Alastack (2026–actualidad).',
                        'Full Stack MERN — ITBA (2026).',
                        'Community Manager y edición de video — Coderhouse (2025).',
                        'Estudio en curso: Ciberseguridad (Fundación YPF / Linux / OSINT).',
                        'Inglés B1 · Español nativo.',
                      ].map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-7 text-[#9E9EA4]">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F4F4F2]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal className="min-w-0">
                <FileTree
                  title="axel-ceballes / perfil"
                  data={[
                    {
                      name: 'axel-ceballes',
                      type: 'folder',
                      children: [
                        {
                          name: 'cv',
                          type: 'folder',
                          children: [
                            { name: 'CV-Axel-Omar-Ceballes.pdf', type: 'file', href: CV_URL, download: true, note: 'Descarga directa' },
                          ],
                        },
                        {
                          name: 'habilidades',
                          type: 'folder',
                          children: [
                            { name: 'Full-Stack-MERN.md', type: 'file', note: 'React · Node · MongoDB' },
                            { name: 'Soporte-IT-Hardware.md', type: 'file', note: 'Help Desk / PC' },
                            { name: 'Automatizaciones-IA-n8n.md', type: 'file', note: 'Flujos / APIs' },
                            { name: 'Ciberseguridad-Linux.md', type: 'file', note: 'Estudio en curso' },
                            { name: 'Community-Manager-Video.md', type: 'file', note: 'Contenido / edición' },
                          ],
                        },
                        {
                          name: 'proyectos',
                          type: 'folder',
                          children: [
                            { name: 'Alastack', type: 'file', href: LINKS.alastack, external: true },
                            { name: 'Muebleria-Hermanos-Jota', type: 'file', href: 'https://github.com/AxelCeballes/MuebleriaJota_v3', external: true },
                            { name: 'LOTUS', type: 'file', href: 'https://github.com/AxelCeballes/ProyectoL.O.T.U.S', external: true },
                            { name: 'SITEC-JackSolutions', type: 'file', href: 'https://github.com/AxelCeballes/JackSolutions', external: true },
                            { name: 'CafeControl', type: 'file', href: 'https://github.com/AxelCeballes/CafeControl', external: true },
                          ],
                        },
                        {
                          name: 'contacto',
                          type: 'folder',
                          children: [
                            { name: 'LinkedIn', type: 'file', href: LINKS.linkedin, external: true },
                            { name: 'GitHub', type: 'file', href: LINKS.github, external: true },
                            { name: 'Instagram (@alastack)', type: 'file', href: LINKS.instagram, external: true },
                            { name: 'alastack.online', type: 'file', href: LINKS.alastack, external: true },
                            { name: 'Email (axelceballes9@gmail.com)', type: 'file', href: `mailto:${LINKS.email}` },
                          ],
                        },
                      ],
                    },
                  ]}
                />
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#666]">
                  Nota: “Programa de Empleabilidad y Comunicación” (Fundación Empujar, no dev web). UNaM: Ingeniería en Electrónica.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="musica" className="relative overflow-hidden border-t border-[#242428] py-20 sm:py-24 lg:py-28">
          <SpectralDrape opacity={0.16} />
          <div className="container-shell relative z-10">
            <SectionTitle
              index="04"
              label="Música"
              title={<>Lo que<br /><span className="text-[#9E9EA4]">suena.</span></>}
              right={<p>Una sola pista. Reproducida de verdad en la web.</p>}
            />
            <Reveal>
              <NowPlaying title="DARE" artist="Gorillaz" />
            </Reveal>
          </div>
        </section>

        <ContactClosingSection />
      </main>

      <footer className="border-t border-[#242428] bg-[#0B0B0C]">
        <div className="container-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666]">© {new Date().getFullYear()} Axel Omar Ceballes</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666]">Hecho en Argentina</p>
          <a href="#top" className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:text-[#F4F4F2]" data-cursor="LINK">Volver arriba ↑</a>
        </div>
      </footer>
    </div>
  )
}
