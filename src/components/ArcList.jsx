import { useMemo } from 'react'

/**
 * ArcList (monochrome adaptation)
 * Inspired by React Bits Pro Arc List.
 * Items distributed along an arc for an editorial capability list.
 */
export default function ArcList({
  items = [],
  label = 'Capacidades',
  title = 'Lo que hago',
}) {
  const normalized = useMemo(
    () => items.map((it) => (typeof it === 'string' ? { label: it, note: '' } : it)),
    [items]
  )

  // Reduced radius + wider viewBox padding so long labels never clip at edges.
  const radius = 270
  const cx = 460
  const cy = 430
  const start = -62
  const end = 62
  const step = normalized.length > 1 ? (end - start) / (normalized.length - 1) : 0

  return (
    <div className="relative overflow-hidden border border-[#242428] bg-[#111113]">
      <div className="grid min-w-0 gap-0 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <div className="min-w-0 border-b border-[#242428] p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="section-label">{label}</p>
          <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F4F4F2] sm:text-4xl">
            {title}
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#9E9EA4]">
            Desarrollo, automatización, soporte IT y comunicación digital con enfoque práctico.
          </p>
        </div>

        <div className="relative min-w-0 overflow-hidden min-h-[280px] sm:min-h-[360px]">
          <svg
            viewBox="0 0 920 460"
            className="hidden h-full w-full max-w-full md:block"
            role="img"
            aria-label="Lista en arco de capacidades"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <radialGradient id="arcGlow" cx="20%" cy="50%" r="70%">
                <stop offset="0%" stopColor="#F4F4F2" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#F4F4F2" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#242428" strokeWidth="1" />
            <circle cx={cx} cy={cy} r={radius - 62} fill="none" stroke="#1d1d20" strokeWidth="1" />
            <circle cx={cx} cy={cy} r={radius - 124} fill="none" stroke="#1a1a1d" strokeWidth="1" />
            <path d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`} fill="url(#arcGlow)" opacity="0.5" />
            {normalized.map((item, i) => {
              const angle = start + step * i
              const rad = (angle * Math.PI) / 180
              const x = cx + Math.cos(rad - Math.PI / 2) * (radius - 18)
              const y = cy + Math.sin(rad - Math.PI / 2) * (radius - 18)
              const ix = cx + Math.cos(rad - Math.PI / 2) * (radius - 64)
              const iy = cy + Math.sin(rad - Math.PI / 2) * (radius - 64)
              const isAccent = i % 2 === 0
              const anchor = x < cx - 40 ? 'end' : x > cx + 40 ? 'start' : 'middle'
              const labelX = x < cx - 40 ? x - 10 : x > cx + 40 ? x + 10 : x
              const label = item.label.toUpperCase()
              return (
                <g key={`${item.label}-${i}`}>
                  <line x1={ix} y1={iy} x2={x} y2={y} stroke="#3a3a3f" strokeWidth="1" />
                  <circle cx={x} cy={y} r={isAccent ? 4 : 3} fill={isAccent ? '#F4F4F2' : '#9E9EA4'} />
                  <text
                    x={labelX}
                    y={y - 10}
                    textAnchor={anchor}
                    fill={isAccent ? '#F4F4F2' : '#D4D4D8'}
                    style={{ fontFamily: 'Space Grotesk, system-ui, sans-serif', fontSize: '13px', fontWeight: 700, letterSpacing: '0.01em' }}
                  >
                    {label}
                  </text>
                  {item.note ? (
                    <text
                      x={labelX}
                      y={y + 8}
                      textAnchor={anchor}
                      fill="#9E9EA4"
                      style={{ fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 'clamp(7px,0.8vw,9px)', letterSpacing: '0.1em' }}
                    >
                      {item.note.toUpperCase()}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </svg>

          <div className="flex h-full flex-col justify-center gap-0 p-6 md:hidden">
            {normalized.map((item, i) => (
              <div key={`${item.label}-${i}`} className="flex min-w-0 items-baseline justify-between gap-4 border-t border-[#1d1d20] py-3">
                <span className="min-w-0 break-words font-display text-lg font-bold uppercase tracking-[-0.02em] text-[#F4F4F2]">{item.label}</span>
                {item.note ? <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA4]">{item.note}</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
