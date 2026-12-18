import { motion } from 'framer-motion'

const loop = (d = 2, delay = 0) => ({ duration: d, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay })
const W = ({ children }) => <div className="flex h-full w-full flex-col gap-2 p-3">{children}</div>
const Bar = ({ w = '60%', d = 0 }) => <motion.div className="h-1.5 rounded-full bg-white/70" animate={{ width: ['20%', w] }} transition={loop(1.8, d)} />

export default function Preview({ type }) {
  const P = {
    browser: (
      <W>
        <div className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/80" /><i className="h-1.5 w-1.5 rounded-full bg-white/35" /><i className="h-1.5 w-1.5 rounded-full bg-white/15" /></div>
        <motion.div className="h-8 rounded bg-white/80" animate={{ opacity: [0.35, 0.9] }} transition={loop()} />
        <Bar /><Bar w="40%" d={0.3} /><Bar w="75%" d={0.6} />
      </W>
    ),
    tables: (
      <div className="grid h-full content-center grid-cols-4 gap-2 p-4">
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={i}
            className="aspect-square rounded border border-[#242428]"
            animate={{ backgroundColor: ['#141416', i % 3 ? '#141416' : '#f4f4f2'] }}
            transition={loop(1.5, i * 0.2)}
          />
        ))}
      </div>
    ),
    bars: (
      <div className="flex h-full items-end gap-2 p-4">
        {[50, 80, 40, 95, 65, 85].map((h, i) => (
          <motion.div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#3a3a3f] to-[#f4f4f2]" animate={{ height: [`${h * 0.4}%`, `${h}%`] }} transition={loop(1.6, i * 0.15)} />
        ))}
      </div>
    ),
    calendar: (
      <div className="grid grid-cols-7 gap-1 p-3">
        {Array.from({ length: 21 }, (_, i) => (
          <motion.div
            key={i}
            className="aspect-square rounded-sm border border-[#242428]"
            animate={{ backgroundColor: ['#141416', i % 5 === 2 ? '#d4d4d8' : '#141416'] }}
            transition={loop(1.2, i * 0.1)}
          />
        ))}
      </div>
    ),
    catalog: (
      <div className="grid grid-cols-3 gap-2 p-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div key={i} className="aspect-[4/3] rounded bg-white/75" animate={{ opacity: [0.2, 0.9] }} transition={loop(1.4, i * 0.2)} />
        ))}
      </div>
    ),
    shop: (
      <W>
        <div className="grid flex-1 grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => <motion.div key={i} className="rounded bg-white/75" animate={{ y: [0, -6] }} transition={loop(1.2, i * 0.25)} />)}
        </div>
        <motion.div className="self-end rounded-full bg-white px-2 py-0.5 font-mono text-[10px] text-black" animate={{ scale: [1, 1.12] }} transition={loop(0.9)}>+ carrito</motion.div>
      </W>
    ),
    nfc: (
      <div className="relative grid h-full place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-white/50"
            animate={{ width: [20, 120], height: [20, 120], opacity: [0.8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
        <span className="h-3 w-3 rounded-full bg-white" />
      </div>
    ),
    flow: (
      <div className="relative flex h-full items-center justify-between px-5">
        <div className="absolute left-8 right-8 top-1/2 h-px bg-[#3a3a3f]" />
        <motion.span className="absolute top-1/2 -mt-1 h-2 w-2 rounded-full bg-white" animate={{ left: ['10%', '88%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative grid h-9 w-9 place-items-center rounded-lg border border-[#3a3a3f] bg-[#141416] font-mono text-[10px] text-white">{['IN', 'IA', 'OUT'][i]}</div>
        ))}
      </div>
    ),
    video: (
      <W>
        <div className="grid flex-1 place-items-center">
          <motion.div className="grid h-10 w-10 place-items-center rounded-full bg-white" animate={{ scale: [1, 1.1] }} transition={loop(1)}>
            <span className="ml-0.5 border-y-[6px] border-l-[10px] border-l-black border-y-transparent" />
          </motion.div>
        </div>
        <div className="h-1 rounded bg-white/10"><motion.div className="h-1 rounded bg-white" animate={{ width: ['5%', '95%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} /></div>
      </W>
    ),
  }

  return (
    <div className="h-44 overflow-hidden rounded-xl border border-[#242428] bg-[#0B0B0C] md:h-56" aria-hidden="true">
      {P[type] || P.browser}
    </div>
  )
}
