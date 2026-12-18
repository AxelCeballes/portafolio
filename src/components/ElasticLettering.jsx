import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * ElasticLettering (monochrome adaptation)
 * Inspired by React Bits Pro Elastic Lettering.
 * Big editorial headline with elastic hover per letter.
 */
export default function ElasticLettering({
  text = '',
  as: Tag = 'h1',
  className = '',
  letterClassName = '',
}) {
  const reduce = useReducedMotion()
  const containerRef = useRef(null)

  const words = String(text).split(' ')

  const handleMove = (e) => {
    if (reduce) return
    const el = containerRef.current
    if (!el) return
    const letters = el.querySelectorAll('[data-elastic-letter]')
    const rect = el.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    letters.forEach((node) => {
      const r = node.getBoundingClientRect()
      const cx = r.left - rect.left + r.width / 2
      const cy = r.top - rect.top + r.height / 2
      const dx = mx - cx
      const dy = my - cy
      const dist = Math.sqrt(dx * dx + dy * dy) || 1
      const force = Math.max(0, 1 - dist / 220)
      const lift = -force * 18
      const stretch = 1 + force * 0.18
      const squash = 1 - force * 0.08
      node.style.transform = `translateY(${lift}px) scaleY(${stretch}) scaleX(${squash})`
    })
  }

  const handleLeave = () => {
    const el = containerRef.current
    if (!el) return
    el.querySelectorAll('[data-elastic-letter]').forEach((node) => {
      node.style.transform = ''
    })
  }

  return (
    <Tag className={className} aria-label={text}>
      <span
        ref={containerRef}
        className="inline-block"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-hidden="true"
      >
        {words.map((word, wi) => (
          <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, ci) => (
              <motion.span
                key={`${wi}-${ci}-${char}`}
                data-elastic-letter
                className={`inline-block origin-bottom will-change-transform transition-transform duration-150 ease-out ${letterClassName}`}
                initial={reduce ? false : { y: '0.2em', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: (wi * 6 + ci) * 0.018, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            ))}
            {wi < words.length - 1 ? <span className="inline-block w-[0.28em]">&nbsp;</span> : null}
          </span>
        ))}
      </span>
    </Tag>
  )
}
