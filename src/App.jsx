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
const Btn = ({ href, children, solid }) => (
  <Magnetic><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm border transition-colors ${solid ? 'bg-bone text-ink border-bone' : 'border-bone/10 hover:bg-bone hover:text-ink'}`}>{children}</a></Magnetic>
)
const Icon = ({ href, label, children }) => (
  <Magnetic><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-10 h-10 grid place-items-center rounded-full border border-bone/10 hover:bg-bone hover:text-ink transition-colors">{children}</a></Magnetic>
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
          <div className="hidden sm:flex gap-2"><Icon href={LINKS.github} label="GitHub"><Github size={16} /></Icon><Icon href={LINKS.linkedin} label="LinkedIn"><Linkedin size={16} /></Icon><Icon href={LINKS.alastack} label="Alastack"><ExternalLink size={16} /></Icon></div>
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
    <section id="top" className="min-h-screen flex flex-col items-center justify-center text-center px-5 pt-14 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--bone)/0.06),transparent_60%)]" />
      <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-mono text-[11px] sm:text-xs border border-bone/10 rounded-full px-4 py-1.5 mb-6 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-bone animate-pulse" />BUENOS AIRES · AVAILABLE FOR PROJECTS
      </motion.p>
      <h1 className="font-display text-[clamp(4.5rem,17vw,15rem)] leading-[.85] flex flex-wrap justify-center" aria-label="Axel Ceballes">
        {word.map((l, i) => (
          <motion.span key={i} aria-hidden="true" initial={{ opacity: 0, filter: 'blur(20px)', y: 60 }} animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.8, ease }} whileHover={{ y: -14 }} className={`inline-block ${i > 4 ? 'outline-text' : ''}`}>{l === ' ' ? '\u00A0\u00A0' : l}</motion.span>
        ))}
      </h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="font-mono text-xs sm:text-sm text-ash mt-6">Full Stack · Ciberseguridad · Automatización IA · Content & Video</motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="flex flex-wrap justify-center items-center gap-3 mt-8">
        <Btn href="#proyectos" solid>Ver Proyectos</Btn><Btn href="#contacto">Contactar</Btn>
        <Icon href={LINKS.github} label="GitHub"><Github size={16} /></Icon><Icon href={LINKS.linkedin} label="LinkedIn"><Linkedin size={16} /></Icon><Icon href={LINKS.alastack} label="Alastack"><ExternalLink size={16} /></Icon>
      </motion.div>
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
    <article className="group relative flex h-full min-h-[340px] w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border border-bone/10 bg-s1 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-bone/30 hover:shadow-[0_18px_50px_-24px_rgba(0,0,0,0.25)] sm:w-[340px]">
      <div className="glow pointer-events-none absolute inset-0 rounded-2xl" />
      <div className="relative overflow-hidden rounded-xl border border-bone/10 bg-ink">
        <Preview type={p.prev} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="relative mt-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-ash">{p.cat}</span>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-bone/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {p.demo || p.demo2 ? 'LIVE' : 'PROJECT'}
        </span>
      </div>
      <h3 className="relative mt-2 font-display text-4xl leading-none text-bone">{p.name}</h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ash">{p.desc}</p>
      <ul className="relative mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <li key={t} className="rounded-full border border-bone/10 bg-ink px-2 py-0.5 font-mono text-[10px] text-ash">{t}</li>
        ))}
      </ul>
      <div className="relative mt-4 flex flex-wrap gap-2 text-sm">
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-bone px-3 py-1.5 text-ink transition-transform duration-200 hover:scale-[1.03]">
            <ArrowUpRight size={14} />Demo
          </a>
        )}
        {p.demo2 && (
          <a href={p.demo2} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-bone px-3 py-1.5 text-ink transition-transform duration-200 hover:scale-[1.03]">
            <ArrowUpRight size={14} />S.I.T.E.C.
          </a>
        )}
        {!p.nogit && (
          <a href={LINKS.repos} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-bone/10 px-3 py-1.5 text-bone transition-colors duration-200 hover:bg-bone hover:text-ink">
            <Github size={14} />GitHub
          </a>
        )}
        {p.nogit && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-bone/10 px-3 py-1.5 text-ash">Case study / Social</span>
        )}
      </div>
    </article>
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
    <section id="proyectos" className="mx-auto max-w-7xl px-5 py-28">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 font-mono text-xs text-ash">// SELECTED WORK</p>
          <div className="flex flex-wrap items-end gap-4">
            <h2 className="font-display text-[clamp(3.5rem,11vw,9rem)] leading-[.85] text-bone">Proyectos</h2>
            <a href={LINKS.repos} target="_blank" rel="noopener noreferrer" className="mb-3 inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-transform duration-200 hover:scale-[1.02]">
              Ver repositorios <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <p className="max-w-md font-mono text-xs leading-relaxed text-ash sm:text-sm">
          Web, SaaS, automatización y contenido. Carrusel continuo con pausa para explorar cada demo.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className="relative rounded-full border border-bone/10 px-4 py-1.5 text-sm text-ash transition-colors hover:text-bone">
            {f === x && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-bone" />}
            <span className={`relative ${f === x ? 'font-medium text-ink' : ''}`}>{x}</span>
          </button>
        ))}
      </div>

      <div className="relative">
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
      </div>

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
