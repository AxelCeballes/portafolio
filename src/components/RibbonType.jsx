import { useReducedMotion } from 'framer-motion'

/**
 * RibbonType (monochrome adaptation)
 * Inspired by React Bits Pro Ribbon Type.
 * Replaces the skills section with kinetic typography ribbons.
 */
export default function RibbonType({ rows = [] }) {
  const reduce = useReducedMotion()

  return (
    <div className="relative w-full overflow-hidden border-y border-[#242428] bg-[#0B0B0C] py-8 sm:py-10">
      <div className="space-y-4 sm:space-y-5">
        {rows.map((row, rowIndex) => {
          const items = [...row.items, ...row.items, ...row.items, ...row.items]
          const reverse = row.reverse ?? rowIndex % 2 === 1
          const duration = row.duration || (28 + rowIndex * 6)
          const skew = row.skew ?? (rowIndex % 2 === 0 ? -1.2 : 1.2)
          return (
            <div key={row.label || rowIndex} className="relative w-full">
              {row.label ? (
                <div className="container-shell mb-2">
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA4]">
                    {row.label}
                  </span>
                </div>
              ) : null}
              <div className="relative w-full overflow-hidden py-2 sm:py-3">
                <div style={{ transform: `skewY(${skew}deg)` }}>
                  <div className="border-y border-[#1d1d20] bg-[#111113]/70 py-4 sm:py-5">
                    <div
                      className="w-full overflow-hidden"
                      style={{
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
                      }}
                    >
                      <div
                        className="flex w-max items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
                        style={reduce ? undefined : {
                          animation: `${reverse ? 'ribbon-right' : 'ribbon-left'} ${duration}s linear infinite`,
                        }}
                      >
                        {items.map((item, i) => (
                          <span key={`${item}-${i}`} className="flex items-center gap-6 sm:gap-8 whitespace-nowrap">
                            <span className={`font-display text-[clamp(1.35rem,3.8vw,3rem)] font-bold uppercase leading-[1.05] tracking-[-0.03em] ${i % 3 === 0 ? 'text-[#F4F4F2]' : i % 3 === 1 ? 'text-[#9E9EA4]' : 'text-transparent [-webkit-text-stroke:1px_#9E9EA4]'}`}>
                              {item}
                            </span>
                            <span className="h-[2px] w-8 shrink-0 bg-[#3a3a3f] sm:w-12" aria-hidden="true" />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <style>{`
        @keyframes ribbon-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes ribbon-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  )
}
