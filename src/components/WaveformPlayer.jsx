import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

/**
 * WaveformPlayer — local monochrome adaptation of React Bits Pro "Waveform Player".
 * Real audio, waveform generated from the decoded file, and drag-to-scrub.
 */

const BARS = 96
const FALLBACK_PEAKS = Array.from({ length: BARS }, (_, i) => {
  const wave = Math.sin(i * 0.42) * 0.18 + Math.sin(i * 0.13) * 0.22 + Math.cos(i * 0.91) * 0.1
  return Math.min(1, Math.max(0.12, 0.42 + wave))
})

const formatTime = (value) => {
  if (!Number.isFinite(value)) return '0:00'
  const s = Math.floor(value)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function WaveformPlayer({
  src = '/audio/dare-preview.m4a',
  label = 'DARE · Gorillaz',
}) {
  const audioRef = useRef(null)
  const draggingRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [peaks, setPeaks] = useState(FALLBACK_PEAKS)

  // Build the waveform from the actual audio buffer (offline context: no autoplay policy issues).
  useEffect(() => {
    let cancelled = false
    const build = async () => {
      try {
        const response = await fetch(src)
        const buffer = await response.arrayBuffer()
        const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext
        if (!OfflineCtx) return
        const ctx = new OfflineCtx(1, 1, 44100)
        const decoded = await ctx.decodeAudioData(buffer)
        const channel = decoded.getChannelData(0)
        const block = Math.max(1, Math.floor(channel.length / BARS))
        const step = Math.max(1, Math.floor(block / 240))
        const next = []
        for (let i = 0; i < BARS; i += 1) {
          let max = 0
          for (let j = 0; j < block; j += step) {
            const value = Math.abs(channel[i * block + j] || 0)
            if (value > max) max = value
          }
          next.push(Math.min(1, Math.max(0.12, 0.12 + max * 2.4)))
        }
        if (!cancelled) setPeaks(next)
      } catch {
        // Keep the deterministic fallback waveform if decoding is unavailable.
      }
    }
    build()
    return () => { cancelled = true }
  }, [src])

  // Audio only starts when the visitor presses play.
  const play = useCallback(() => {
    const el = audioRef.current
    if (!el) return
    const attempt = el.play()
    if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {})
  }, [])

  const toggle = () => {
    const el = audioRef.current
    if (!el) return
    if (el.paused) play()
    else el.pause()
  }

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  const seek = useCallback((clientX, node) => {
    const el = audioRef.current
    if (!el || !node) return
    const rect = node.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    if (Number.isFinite(el.duration) && el.duration > 0) {
      el.currentTime = ratio * el.duration
      setCurrentTime(el.currentTime)
    }
  }, [])

  const onPointerDown = (e) => {
    draggingRef.current = true
    e.currentTarget.setPointerCapture?.(e.pointerId)
    seek(e.clientX, e.currentTarget)
  }
  const onPointerMove = (e) => {
    if (draggingRef.current) seek(e.clientX, e.currentTarget)
  }
  const onPointerUp = (e) => {
    draggingRef.current = false
    e.currentTarget.releasePointerCapture?.(e.pointerId)
  }
  const onKeyDown = (e) => {
    const el = audioRef.current
    if (!el) return
    if (e.key === 'ArrowRight') { el.currentTime = Math.min(el.duration || 0, el.currentTime + 5); e.preventDefault() }
    if (e.key === 'ArrowLeft') { el.currentTime = Math.max(0, el.currentTime - 5); e.preventDefault() }
    if (e.key === ' ' || e.key === 'Enter') { toggle(); e.preventDefault() }
  }

  return (
    <div className="w-full">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
      />

      <div
        className="flex h-24 w-full cursor-pointer touch-none items-center gap-[2px] select-none sm:h-28"
        role="slider"
        tabIndex={0}
        aria-label={`Reproductor de ${label}`}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration) || 30}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} de ${formatTime(duration)}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        data-cursor="SCRUB"
      >
        {peaks.map((peak, i) => (
          <span
            key={i}
            className="min-w-0 flex-1 rounded-[1px] transition-colors duration-150"
            style={{
              height: `${Math.round(peak * 100)}%`,
              backgroundColor: i / peaks.length <= progress ? '#F4F4F2' : '#3a3a3f',
            }}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#F4F4F2] bg-[#F4F4F2] text-[#0B0B0C] transition hover:bg-[#D4D4D8]"
            aria-label={playing ? 'Pausar' : 'Reproducir'}
            aria-pressed={playing}
            data-cursor={playing ? 'PAUSAR' : 'PLAY'}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
          </button>
          <div className="font-mono text-[11px] tabular-nums tracking-[0.12em] text-[#9E9EA4]">
            <span className="text-[#F4F4F2]">{formatTime(currentTime)}</span>
            <span className="mx-1.5 text-[#666]">/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#666] sm:block">
          Arrastrá para recorrer
        </p>
      </div>
    </div>
  )
}
