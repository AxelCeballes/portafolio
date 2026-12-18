import { ExternalLink } from 'lucide-react'
import WaveformPlayer from './WaveformPlayer.jsx'

/**
 * NowPlaying — adapted to portfolio monochrome tokens.
 * Single-track card with real cover and an interactive waveform player.
 */
export default function NowPlaying({
  title = 'DARE',
  artist = 'Gorillaz',
  cover = '/projects/dare-cover.jpg',
  audioSrc = '/audio/dare-preview.m4a',
  spotifyUrl = 'https://open.spotify.com/intl-es/track/4Hff1IjRbLGeLgFgxvHflk',
}) {
  return (
    <div className="mx-auto grid max-w-4xl gap-0 overflow-hidden border border-[#242428] bg-[#111113] md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <div className="relative aspect-square min-h-[260px] overflow-hidden border-b border-[#242428] bg-[#141416] md:border-b-0 md:border-r">
        <img
          src={cover}
          alt={`Portada de ${title} de ${artist}`}
          className="h-full w-full object-cover grayscale contrast-110 brightness-75"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/60 via-transparent to-transparent" />
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center gap-2 border border-[#3a3a3f] bg-[#0B0B0C]/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D4D4D8] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F4F4F2]" aria-hidden="true" />
            Now Playing
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA4]">Sonando ahora</p>
          <h3 className="mt-5 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#F4F4F2]">
            {title}
          </h3>
          <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.18em] text-[#9E9EA4]">
            {artist}
          </p>
        </div>

        <div className="mt-10">
          <WaveformPlayer src={audioSrc} label={`${title} · ${artist}`} />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#242428] pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666]">
              Useful snippet · Demo de 30s
            </p>
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA4] transition hover:text-[#F4F4F2]"
              data-cursor="LINK"
            >
              Escuchar en Spotify
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
