import { useEffect, useState } from 'react'
import { ArrowUpRight, Copy, Github, Instagram, Linkedin } from 'lucide-react'
import Signature from './components/Signature.jsx'

const EMAIL = 'axelceballes9@gmail.com'

function BrandLogo({ className = '' }) {
  return <img src="/logo.png" alt="" className={`rounded-full object-cover ${className}`} />
}

const LINKS = [
  { label: '@AxelCeballes', href: 'https://github.com/AxelCeballes', icon: Github },
  { label: '@alastack', href: 'https://www.instagram.com/alastack/', icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ceballesaxel79', icon: Linkedin },
  { label: 'alastack.online', href: 'https://www.alastack.online/', icon: BrandLogo },
]

export default function ContactClosingSection() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timeout = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = EMAIL
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
  }

  return (
    <section id="contacto" className="relative overflow-hidden border-t border-[#242428] bg-[#0B0B0C] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9E9EA4]">
          05 / Contacto
        </p>

        <h2 className="mt-6 font-display text-[clamp(2.8rem,8.5vw,8rem)] font-bold uppercase leading-[0.88] tracking-[-0.05em] text-[#F4F4F2]">
          ¿Armamos<br />algo? Hablemos.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-[#9E9EA4] sm:text-lg">
          Disponible para oportunidades en desarrollo web, soporte IT y proyectos digitales.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[#242428] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E9EA4] transition duration-300 hover:border-[#F4F4F2] hover:text-[#F4F4F2]"
              data-cursor="LINK"
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 border border-[#242428] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E9EA4] transition duration-300 hover:border-[#F4F4F2] hover:text-[#F4F4F2]"
            aria-label="Copiar email"
            aria-live="polite"
            data-cursor="LINK"
          >
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {copied ? 'Email copiado' : 'Copiar email'}
          </button>
        </div>

        <a
          href={`mailto:${EMAIL}`}
          className="group mt-14 block break-all font-display text-[clamp(2rem,10vw,8rem)] font-bold lowercase leading-[0.92] tracking-[-0.06em] text-[#F4F4F2] transition hover:text-white"
          aria-label={`Enviar correo a ${EMAIL}`}
          data-cursor="EMAIL"
        >
          <span className="block">axelceballes9@</span>
          <span className="block">gmail.com</span>
          <ArrowUpRight className="ml-2 inline-block h-[0.45em] w-[0.45em] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
        </a>

        <div className="mt-16 flex flex-col gap-8 border-t border-[#242428] pt-10 sm:flex-row sm:items-end sm:justify-between">
          <Signature />
          <p className="max-w-sm font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-[#666] sm:text-right">
            Merlo, Buenos Aires, Argentina.<br />
            Disponible para trabajo remoto e híbrido.
          </p>
        </div>
      </div>
    </section>
  )
}
