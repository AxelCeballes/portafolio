import { motion } from 'framer-motion'
const loop = (d = 2, delay = 0) => ({ duration: d, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay })
const W = ({ children }) => <div className="w-full h-full p-3 flex flex-col gap-2">{children}</div>
const Bar = ({ w = '60%', d = 0 }) => <motion.div className="h-1.5 rounded-full bg-bone/70" animate={{ width: ['20%', w] }} transition={loop(1.8, d)} />

export default function Preview({ type }) {
  const P = {
    browser: <W><div className="flex gap-1">{[0,1,2].map(i => <i key={i} className="w-1.5 h-1.5 rounded-full bg-bone/40" />)}</div>
      <motion.div className="h-8 rounded bg-bone/90" animate={{ opacity: [.5, 1] }} transition={loop()} /><Bar /><Bar w="40%" d={.3} /><Bar w="75%" d={.6} /></W>,
    tables: <div className="grid grid-cols-4 gap-2 p-4 h-full content-center">{Array.from({ length: 8 }, (_, i) =>
      <motion.div key={i} className="aspect-square rounded border border-bone/50" animate={{ backgroundColor: ['#09090b', i % 3 ? '#09090b' : '#f4f4f5'] }} transition={loop(1.5, i * .2)} />)}</div>,
    bars: <div className="flex items-end gap-2 h-full p-4">{[50, 80, 40, 95, 65, 85].map((h, i) =>
      <motion.div key={i} className="flex-1 bg-bone rounded-t" animate={{ height: [`${h * .4}%`, `${h}%`] }} transition={loop(1.6, i * .15)} />)}</div>,
    calendar: <div className="grid grid-cols-7 gap-1 p-3">{Array.from({ length: 21 }, (_, i) =>
      <motion.div key={i} className="aspect-square rounded-sm border border-bone/30" animate={{ backgroundColor: ['#09090b', i % 5 === 2 ? '#f4f4f5' : '#09090b'] }} transition={loop(1.2, i * .1)} />)}</div>,
    catalog: <div className="grid grid-cols-3 gap-2 p-3">{[0,1,2,3,4,5].map(i =>
      <motion.div key={i} className="aspect-[4/3] rounded bg-bone/80" animate={{ opacity: [.25, 1] }} transition={loop(1.4, i * .2)} />)}</div>,
    shop: <W><div className="grid grid-cols-3 gap-2 flex-1">{[0,1,2].map(i => <motion.div key={i} className="rounded bg-bone/80" animate={{ y: [0, -6] }} transition={loop(1.2, i * .25)} />)}</div>
      <motion.div className="self-end px-2 py-0.5 text-[10px] font-mono rounded-full bg-bone text-ink" animate={{ scale: [1, 1.15] }} transition={loop(.9)}>+ carrito</motion.div></W>,
    nfc: <div className="h-full grid place-items-center relative">{[0,1,2].map(i =>
      <motion.span key={i} className="absolute rounded-full border border-bone" animate={{ width: [20, 120], height: [20, 120], opacity: [.9, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * .8 }} />)}
      <span className="w-3 h-3 rounded-full bg-bone" /></div>,
    flow: <div className="h-full flex items-center justify-between px-5 relative">
      <div className="absolute left-8 right-8 top-1/2 h-px bg-bone/30" />
      <motion.span className="absolute top-1/2 -mt-1 w-2 h-2 rounded-full bg-bone" animate={{ left: ['10%', '88%'] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />
      {[0,1,2].map(i => <div key={i} className="relative w-9 h-9 rounded-lg border border-bone bg-ink grid place-items-center font-mono text-[10px]">{['IN','IA','OUT'][i]}</div>)}</div>,
    video: <W><div className="flex-1 grid place-items-center"><motion.div className="w-10 h-10 rounded-full bg-bone grid place-items-center" animate={{ scale: [1, 1.12] }} transition={loop(1)}>
      <span className="ml-0.5 border-l-[10px] border-l-ink border-y-[6px] border-y-transparent" /></motion.div></div>
      <div className="h-1 bg-bone/20 rounded"><motion.div className="h-1 bg-bone rounded" animate={{ width: ['5%', '95%'] }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} /></div></W>,
  }
  return <div className="h-36 rounded-2xl border border-white/10 bg-ink overflow-hidden" aria-hidden="true">{P[type]}</div>
}
