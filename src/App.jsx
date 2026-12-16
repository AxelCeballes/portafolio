import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Github, Linkedin, Mail, Copy, Check, ExternalLink, Instagram, Send, Menu, X, Code2, Moon, Sun, Pause, Play, ArrowUpRight } from 'lucide-react'
import { LINKS, NAV, FILTERS, PROJECTS, SKILLS, TOOLS, ROW1, ROW2, STUDIES } from './data.js'
import Preview from './Previews.jsx'
import ContactClosingSection from './ContactClosingSection.jsx'

const ease = [0.22, 1, 0.36, 1]
const Reveal = ({ children, className = '', delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease }}>{children}</motion.div>
)
const Title = ({ children, tag }) => (
  <Reveal className="mb-10"><p className="font-mono text-xs text-ash mb-2">{tag}</p><h2 className="font-display text-[clamp(3.5rem,11vw,9rem)] leading-[.85]">{children}</h2></Reveal>
)

function Magnetic({ children, className = '' }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  return (
    <motion.div className={`inline-block ${className}`} style={{ x: sx, y: sy }}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}
const Btn = ({ href, children, solid, className = '' }) => (
  <Magnetic>
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 sm:text-[15px] ${solid
        ? 'border-bone bg-bone text-ink shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] hover:opacity-90'
        : 'border-bone/15 bg-transparent text-bone hover:bg-bone hover:text-ink'} ${className}`}
    >
      {children}
    </motion.a>
  </Magnetic>
)

const iconStyles = {
  github: 'hover:bg-[#24292e] hover:text-white hover:border-[#24292e] dark:hover:bg-[#f6f8fa] dark:hover:text-[#24292e] dark:hover:border-[#f6f8fa]',
  linkedin: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
  neutral: 'hover:bg-bone hover:text-ink hover:border-bone',
}

const Icon = ({ href, label, children, brand = 'neutral', size = 'md' }) => (
  <Magnetic>
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -2, scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className={`grid place-items-center rounded-full border border-bone/15 bg-s1/70 text-bone transition-colors duration-200 ${size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'} ${iconStyles[brand] || iconStyles.neutral}`}
    >
      {children}
    </motion.a>
  </Magnetic>
)
function CopyBtn() {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email) } catch { const t = document.createElement('textarea'); t.value = LINKS.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove() }
    setOk(true); setTimeout(() => setOk(false), 2000)
  }
  return (
    <motion.button whileTap={{ scale: 0.95 }} onClick={copy} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-bone/10 text-sm hover:bg-bone hover:text-ink transition-colors">
      {ok ? <Check size={14} /> : <Copy size={14} />}<span role="status">{ok ? '¡Copiado!' : LINKS.email}</span>
    </motion.button>
  )
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return false
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <button
      type="button"
      onClick={() => setDark((v) => !v)}
      aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={dark ? 'Modo claro' : 'Modo oscuro'}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-bone/10 px-3 text-sm text-ash transition-colors hover:bg-bone hover:text-ink"
    >
      {dark ? <Sun size={15} /> : <Moon size={15} />}
      <span className="hidden sm:inline">{dark ? 'Claro' : 'Oscuro'}</span>
    </button>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/70 backdrop-blur-md border-b border-bone/10">
      <nav className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between" aria-label="Principal">
        <a href="#top" className="font-display text-3xl tracking-wider">AXL</a>
        <ul className="hidden md:flex gap-7 text-sm text-ash">{NAV.map(([n, h]) => <li key={h}><a className="hover:text-bone transition-colors" href={h}>{n}</a></li>)}</ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden sm:flex gap-2"><Icon href={LINKS.github} label="GitHub" brand="github"><Github size={16} /></Icon><Icon href={LINKS.linkedin} label="LinkedIn" brand="linkedin"><Linkedin size={16} /></Icon><Icon href={LINKS.alastack} label="Alastack" brand="neutral"><ExternalLink size={16} /></Icon></div>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </nav>
      {open && <ul className="md:hidden px-5 pb-4 space-y-3 text-ash">{NAV.map(([n, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)}>{n}</a></li>)}</ul>}
    </header>
  )
}

function Hero() {
  const word = 'AXEL CEBALLES'.split('')
  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--bone)/0.06),transparent_60%)]" />
      <div className="absolute inset-x-0 top-24 -z-10 mx-auto h-56 max-w-3xl rounded-full bg-bone/[0.03] blur-3xl" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7, ease }}
        className="mb-7 text-[11px] font-semibold uppercase tracking-[0.28em] text-ash sm:text-xs"
      >
        Buenos Aires, Argentina
      </motion.p>

      <h1 className="font-display text-[clamp(4.5rem,17vw,15rem)] leading-[.85] flex flex-wrap justify-center" aria-label="Axel Ceballes">
        {word.map((l, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ opacity: 0, filter: 'blur(20px)', y: 60 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease }}
            whileHover={{ y: -14 }}
            className={`inline-block ${i > 4 ? 'outline-text' : ''}`}
          >
            {l === ' ' ? '\u00A0\u00A0' : l}
          </motion.span>
        ))}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7, ease }}
        className="mt-7 max-w-3xl text-base leading-relaxed text-ash sm:text-lg"
      >
        <span className="font-medium text-bone">Full Stack Developer</span>
        <span className="mx-2 text-bone/30">/</span>
        Ciberseguridad
        <span className="mx-2 text-bone/30">/</span>
        Automatización &amp; IA
        <span className="mx-2 text-bone/30">/</span>
        Contenido &amp; Video
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.25, duration: 0.7, ease }}
        className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
      >
        <Btn href="#proyectos" solid>
          Ver proyectos
          <ArrowUpRight size={16} />
        </Btn>
        <Btn href="#contacto">
          <Mail size={16} />
          Contactar
        </Btn>
        <div className="mx-1 hidden h-8 w-px bg-bone/10 sm:block" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <Icon href={LINKS.github} label="GitHub" brand="github" size="lg"><Github size={20} /></Icon>
          <Icon href={LINKS.linkedin} label="LinkedIn" brand="linkedin" size="lg"><Linkedin size={20} /></Icon>
          <Icon href={LINKS.alastack} label="Alastack" brand="neutral" size="lg"><ExternalLink size={20} /></Icon>
        </div>
      </motion.div>

      <motion.a
        href="#proyectos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        className="mt-14 inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-bone"
      >
        <span className="h-px w-8 bg-bone/25" />
        Scroll para ver proyectos
      </motion.a>
    </section>
  )
}

const Row = ({ items, rev }) => (
  <div className="overflow-hidden py-3" aria-hidden="true">
    <div className={`mq ${rev ? 'rev' : ''} font-display text-4xl sm:text-5xl`}>
      {[...items, ...items, ...items, ...items].map((t, i) => <span key={i} className={`mr-8 whitespace-nowrap ${i % 2 ? 'outline-text' : ''}`}>{t} <span className="text-ash">✦</span></span>)}
    </div>
  </div>
)
const Marquees = () => <div className="border-y border-bone/10"><Row items={ROW1} /><Row items={ROW2} rev /></div>

function ProjectCard({ p }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative flex h-full min-h-[340px] w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border border-bone/10 bg-s1 p-5 hover:border-bone/25 hover:shadow-[0_20px_55px_-28px_rgba(0,0,0,0.28)] sm:w-[340px]"
    >
      <div className="glow pointer-events-none absolute inset-0 rounded-2xl" />
      <div className="relative overflow-hidden rounded-xl border border-bone/10 bg-ink">
        <Preview type={p.prev} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <h3 className="relative mt-5 font-display text-4xl leading-none text-bone">{p.name}</h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-ash">{p.desc}</p>

      <ul className="relative mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <li key={t} className="rounded-full border border-bone/10 bg-ink/60 px-2.5 py-1 font-mono text-[10px] text-ash">
            {t}
          </li>
        ))}
      </ul>

      <div className="relative mt-5 flex flex-wrap gap-2 text-sm">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-bone px-4 py-2 font-medium text-ink transition-transform duration-200 hover:scale-[1.03]">
            <ArrowUpRight size={14} />Ver demo
          </a>
        )}
        {p.demo2 && (
          <a href={p.demo2} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 px-4 py-2 font-medium text-bone transition-colors duration-200 hover:bg-bone hover:text-ink">
            <ArrowUpRight size={14} />S.I.T.E.C.
          </a>
        )}
        {!p.nogit && (
          <a href={LINKS.repos} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-bone/15 px-4 py-2 font-medium text-bone transition-colors duration-200 hover:bg-bone hover:text-ink">
            <Github size={14} />Código
          </a>
        )}
      </div>
    </motion.article>
  )
}

function Projects() {
  const [f, setF] = useState(FILTERS[0])
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const list = f === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.cat === f)
  const loop = [...list, ...list]
  const isPaused = paused || hovered

  return (
    <section id="proyectos" className="mx-auto max-w-7xl px-5 pb-24 pt-20 sm:pt-24">
      <Reveal className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-ash">Trabajo seleccionado</p>
          <div className="flex flex-wrap items-end gap-4 sm:gap-6">
            <h2 className="font-display text-[clamp(4rem,12vw,10rem)] leading-[.82] text-bone">Proyectos</h2>
            <motion.a
              href={LINKS.repos}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-bone bg-bone px-5 py-3 text-sm font-semibold text-ink shadow-[0_8px_24px_-12px_rgba(0,0,0,0.35)] transition-colors hover:opacity-90"
            >
              Ver repositorios <ArrowUpRight size={16} />
            </motion.a>
          </div>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ash sm:text-base">
          Productos web, SaaS, automatizaciones y contenido real. Explorá cada proyecto y abrí la demo o el código.
        </p>
      </Reveal>

      <Reveal className="mb-8 flex flex-wrap gap-2" delay={0.05}>
        {FILTERS.map((x) => (
          <motion.button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="relative rounded-full border border-bone/10 px-4 py-2 text-sm text-ash transition-colors hover:border-bone/25 hover:text-bone"
          >
            {f === x && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-bone" />}
            <span className={`relative ${f === x ? 'font-medium text-ink' : ''}`}>{x}</span>
          </motion.button>
        ))}
      </Reveal>

      <Reveal className="relative" delay={0.1}>
        <div className="overflow-hidden rounded-[2rem] border border-bone/10 bg-ink/40 py-4">
          <div
            className="projects-marquee flex w-max gap-4 px-4"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {loop.map((p, i) => (
              <ProjectCard key={p.name + '-' + i} p={p} />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink to-transparent sm:w-20" />

        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
          aria-pressed={paused}
          className="absolute bottom-6 right-6 z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-bone text-ink shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {paused ? <Play size={20} fill="currentColor" /> : <Pause size={20} fill="currentColor" />}
        </button>
      </Reveal>

      <p className="mt-5 font-mono text-[11px] text-ash">
        {paused ? 'Carrusel en pausa.' : 'Carrusel en movimiento.'} También podés hoverear para pausar y abrir cada demo o repositorio.
      </p>
    </section>
  )
}

function Skills() {
  const [a, setA] = useState(0)
  return (
    <section id="skills" className="max-w-7xl mx-auto px-5 py-28">
      <Title tag="// 4 PILARES">Skills</Title>
      <div className="flex flex-col lg:flex-row gap-4 lg:h-[420px]">
        {SKILLS.map(([t, ic, items], i) => (
          <motion.div key={t} layout onHoverStart={() => setA(i)} onClick={() => setA(i)} tabIndex={0} onFocus={() => setA(i)}
            animate={{ flex: a === i ? 3.2 : 1 }} transition={{ duration: 0.5, ease }}
            className={`relative overflow-hidden rounded-3xl border p-6 cursor-pointer ${a === i ? 'bg-bone text-ink border-bone' : 'bg-s1 border-bone/10'}`}>
            <span className="font-display text-6xl block leading-none">{ic}</span>
            <h3 className="font-display text-3xl mt-3 leading-none">{t}</h3>
            <AnimatePresence>
              {a === i && (
                <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap gap-2 mt-5">
                  {items.map((s, k) => <motion.li key={s} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.04 }} className="px-3 py-1 rounded-full border border-ink/30 text-sm">{s}</motion.li>)}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <Reveal className="mt-6 flex flex-wrap gap-2">{TOOLS.map(t => <motion.span key={t} whileHover={{ scale: 1.1, rotate: -3 }} className="font-mono text-xs px-3 py-1.5 rounded-full border border-bone/10 hover:bg-bone hover:text-ink transition-colors cursor-default">{t}</motion.span>)}</Reveal>
    </section>
  )
}

function Path() {
  return (
    <section id="trayectoria" className="max-w-7xl mx-auto px-5 py-28">
      <Title tag="// FORMACIÓN">Trayectoria</Title>
      <ol className="grid sm:grid-cols-2 gap-4">
        {STUDIES.map(([a, b], i) => (
          <Reveal key={a} delay={i * 0.08}><li className="list-none rounded-3xl border border-bone/10 bg-s1 p-6 hover:border-bone/30 transition-colors"><h3 className="font-display text-4xl leading-none">{a}</h3><p className="font-mono text-xs text-ash mt-2">{b}</p></li></Reveal>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' }), [sent, setSent] = useState(false)
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => {
    e.preventDefault(); setSent(true)
    const body = `${f.msg}\n\nNombre: ${f.name}\nEmail: ${f.email}`
    setTimeout(() => { window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent('Proyecto: ' + f.name)}&body=${encodeURIComponent(body)}` }, 800)
  }
  const inp = 'w-full bg-transparent border-b border-bone/10 py-3 outline-none focus:border-bone transition-colors'
  return (
    <section id="contacto" className="max-w-7xl mx-auto px-5 py-28">
      <Title tag="// HABLEMOS">Contacto</Title>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          <CopyBtn />
          <div className="flex flex-wrap gap-3"><Btn href={`mailto:${LINKS.email}`}><Mail size={15} />Email</Btn><Btn href={LINKS.github}><Github size={15} />GitHub</Btn><Btn href={LINKS.linkedin}><Linkedin size={15} />LinkedIn</Btn><Btn href={LINKS.alastack}><ExternalLink size={15} />Alastack</Btn><Btn href={LINKS.instagram}><Instagram size={15} />Instagram</Btn></div>
        </div>
        <div style={{ perspective: 1000 }}>
          <motion.form onSubmit={submit} animate={sent ? { rotateX: -85, y: -50, opacity: 0, scale: 0.8 } : { rotateX: 0, y: 0, opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }} style={{ transformOrigin: 'top' }} className="bg-s1 border border-bone/10 rounded-3xl p-7 space-y-4">
            <label className="block text-sm text-ash">Nombre<input required className={inp} value={f.name} onChange={set('name')} /></label>
            <label className="block text-sm text-ash">Email<input required type="email" className={inp} value={f.email} onChange={set('email')} /></label>
            <label className="block text-sm text-ash">Proyecto<textarea required rows={3} className={inp} value={f.msg} onChange={set('msg')} /></label>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bone text-ink font-medium hover:scale-105 active:scale-95 transition-transform"><Send size={15} />Enviar</button>
          </motion.form>
          {sent && <p role="status" className="font-mono text-sm mt-4">&gt; Enviado. Se abre tu correo…</p>}
        </div>
      </div>
    </section>
  )
}

const Footer = () => (
  <footer className="border-t border-bone/10 max-w-7xl mx-auto px-5 py-14">
    <p className="font-display text-[clamp(3rem,12vw,10rem)] leading-[.85]">AXL // ALASTACK</p>
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-8 text-sm text-ash">
      {NAV.map(([n, h]) => <a key={h} href={h} className="hover:text-bone">{n}</a>)}<a href={LINKS.portfolio} className="hover:text-bone">axelceballes.vercel.app</a>
    </div>
    <p className="font-mono text-[11px] text-ash/60 mt-6">© {new Date().getFullYear()} Axel Omar Ceballes · Buenos Aires, Argentina</p>
  </footer>
)

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main><Hero /><Marquees /><Projects /><Skills /><Path /></main>
      <ContactClosingSection />
    </MotionConfig>
  )
}
