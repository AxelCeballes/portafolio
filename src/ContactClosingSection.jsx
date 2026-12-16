import { useEffect, useState } from 'react';
import { ArrowUpRight, Copy, Github, Globe, Instagram, Linkedin } from 'lucide-react';

const EMAIL = 'axelceballes9@gmail.com';

const LINKS = [
  {
    label: 'AxelCeballes',
    href: 'https://github.com/AxelCeballes',
    icon: Github,
  },
  {
    label: 'Axel Ceballes',
    href: 'https://www.linkedin.com/in/ceballesaxel79',
    icon: Linkedin,
  },
  {
    label: 'alastack.online',
    href: 'https://www.alastack.online/',
    icon: Globe,
  },
  {
    label: '@alastack',
    href: 'https://www.instagram.com/alastack/',
    icon: Instagram,
  },
];

export default function ContactClosingSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <section id="contacto" className="w-full bg-ink px-6 py-10 text-bone sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-12 sm:gap-16 lg:gap-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-xl text-2xl font-medium leading-tight tracking-[-0.02em] text-bone sm:text-3xl lg:text-[2.1rem]">
            Building something? Let&apos;s talk.
          </p>

          <div className="flex flex-wrap gap-3 lg:max-w-[52rem] lg:justify-end">
            {LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-bone/10 bg-s1 px-4 py-2.5 text-sm font-medium text-bone transition-colors duration-200 hover:bg-s2"
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span
              className={`text-sm font-medium transition-opacity duration-200 ${
                copied ? 'text-bone opacity-100' : 'text-ash opacity-100'
              }`}
              aria-live="polite"
            >
              {copied ? 'Copied!' : 'Click to copy'}
            </span>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ash transition-colors duration-200 hover:text-bone"
            >
              Send email
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="group block w-full min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-bone focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            aria-label={`Copiar correo ${EMAIL}`}
            title="Copiar correo"
          >
            <span className="block max-w-full text-[clamp(2.4rem,8.5vw,8.8rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-bone">
              <span className="block [overflow-wrap:anywhere]">axelceballes9@</span>
              <span className="block [overflow-wrap:anywhere]">gmail.com</span>
            </span>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ash transition-colors duration-200 group-hover:text-bone">
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{copied ? 'Email copied to clipboard' : EMAIL}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
