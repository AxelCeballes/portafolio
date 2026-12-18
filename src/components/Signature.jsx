import { motion, useReducedMotion } from 'framer-motion'

/**
 * Signature — local monochrome adaptation of React Bits Pro "Signature".
 * A self-writing ink signature. No external font or registry key required.
 */

const STROKES = [
  // a
  'M 28 104 C 38 100, 48 82, 58 68 C 64 60, 72 62, 71 72 C 70 84, 56 104, 50 104 C 44 104, 48 94, 56 86 C 62 80, 72 78, 80 82',
  // x
  'M 80 82 C 90 68, 102 58, 108 62 C 114 66, 96 88, 94 96 C 92 104, 104 96, 116 82 C 124 72, 132 68, 136 74',
  // e
  'M 136 74 C 144 78, 142 94, 134 100 C 126 106, 116 100, 120 90 C 124 80, 140 78, 150 84 C 156 88, 162 86, 168 80',
  // l
  'M 168 80 C 180 58, 190 36, 194 28 C 198 20, 202 24, 200 34 C 196 58, 184 84, 186 96 C 188 104, 200 98, 212 86',
  // flourish
  'M 18 122 C 80 133, 178 134, 266 116 C 292 110, 314 104, 342 108',
]

export default function Signature({ label = 'Firma', className = '' }) {
  const reduce = useReducedMotion()

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 360 150"
        className="h-auto w-[min(320px,72vw)] overflow-visible"
        role="img"
        aria-label="Firma de Axel"
      >
        <defs>
          <filter id="signature-ink" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.35" result="soft" />
            <feMerge>
              <feMergeNode in="soft" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          fill="none"
          stroke="#F4F4F2"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#signature-ink)"
        >
          {STROKES.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                pathLength: { duration: 0.85, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.2, delay: i * 0.16 },
              }}
            />
          ))}
        </g>
      </svg>
      {label ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#666]">{label}</span>
      ) : null}
    </div>
  )
}
