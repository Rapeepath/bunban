import { useId } from 'react'
import { motif, motifPath, type MotifName } from '../lib/khit'
import type { Weave } from '../lib/types'

function safeId(id: string) {
  return 'k' + id.replace(/[^a-zA-Z0-9_-]/g, '')
}

interface BandProps {
  motifs?: MotifName[]
  weft?: string
  accent?: string
  ground?: string
  /** size of one thread square in px */
  cell?: number
  /** run the loom: rows appear one by one from the bottom (only under html.motion-ok) */
  weave?: boolean
  className?: string
}

/**
 * A woven border: motifs in a row between two dotted selvedge lines, repeated across the full width.
 * Drawn on the thread grid at a fixed cell size so every square stays crisp.
 */
export function KhitBand({
  motifs = ['diamond', 'flower'],
  weft = 'var(--pink)',
  accent = 'var(--turmeric)',
  ground = 'transparent',
  cell = 6,
  weave = false,
  className,
}: BandProps) {
  const id = safeId(useId())
  const H = Math.max(...motifs.map((m) => motif(m).h))
  const gap = 2
  let x = 1
  const parts = motifs.map((m, i) => {
    const mm = motif(m)
    const d = motifPath(m, x, 2 + Math.floor((H - mm.h) / 2))
    x += mm.w + gap
    return <path key={i} d={d} fill={i % 2 ? accent : weft} />
  })
  const tileW = x - 1
  const tileH = H + 4
  const dots: string[] = []
  for (let i = 0; i < tileW; i += 2) dots.push(`M${i} 0h1v1h-1zM${i + 1} ${tileH - 1}h1v1h-1z`)

  return (
    <svg
      className={['khit-band', weave ? 'khit-band--weave' : '', className].filter(Boolean).join(' ')}
      width="100%"
      height={tileH * cell}
      aria-hidden="true"
      focusable="false"
      shapeRendering="crispEdges"
      style={{ ['--rows' as string]: tileH }}
    >
      <defs>
        <pattern id={id} width={tileW * cell} height={tileH * cell} patternUnits="userSpaceOnUse">
          <g transform={`scale(${cell})`}>
            <rect width={tileW} height={tileH} fill={ground} />
            {parts}
            <path d={dots.join('')} fill={weft} opacity="0.7" />
          </g>
        </pattern>
      </defs>
      <rect className="khit-band__cloth" width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** One motif on its own, e.g. the heart in the logo */
export function KhitMotif({
  name,
  color = 'currentColor',
  size = 24,
  className,
  title,
}: {
  name: MotifName
  color?: string
  size?: number
  className?: string
  title?: string
}) {
  const m = motif(name)
  return (
    <svg
      className={className}
      viewBox={`0 0 ${m.w} ${m.h}`}
      width={size}
      height={(size * m.h) / m.w}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={motifPath(name)} fill={color} />
    </svg>
  )
}

/**
 * A woven swatch: the product's signature motif in a half-drop repeat, with selvedge lines and a
 * fringe. Stands in for a sato bottle wherever the law forbids showing the product itself.
 */
export function KhitSwatch({ weave, label, className }: { weave: Weave; label?: string; className?: string }) {
  const id = safeId(useId())
  const m = motif(weave.motif)
  const gap = 2
  const tw = (m.w + gap) * 2
  const th = (m.h + gap) * 2
  // Whole repeats across the width, so no motif is cut at the selvedge
  const cols = Math.max(3, Math.round(60 / tw))
  const W = cols * tw - gap + 2
  const H = Math.round(W * 1.2)
  const fringe: string[] = []
  for (let i = 1; i < W; i += 2) fringe.push(`M${i} ${H - 6}h0.6v${4 + (i % 3)}h-0.6z`)
  return (
    <svg
      className={['khit-swatch', className].filter(Boolean).join(' ')}
      viewBox={`0 0 ${W} ${H}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      shapeRendering="crispEdges"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={id} width={tw} height={th} patternUnits="userSpaceOnUse" x="1" y="1">
          <path d={motifPath(weave.motif, 0, 0)} fill={weave.weft} />
          <path d={motifPath(weave.motif, m.w + gap, (m.h + gap) / 2)} fill={weave.accent ?? weave.weft} />
          <path d={motifPath(weave.motif, m.w + gap, (m.h + gap) / 2 - th)} fill={weave.accent ?? weave.weft} />
        </pattern>
      </defs>
      <rect x="0" y="0" width={W} height={H - 6} fill={weave.ground} />
      <rect x="0" y="4" width={W} height={H - 14} fill={`url(#${id})`} />
      <rect x="0" y="1" width={W} height="1" fill={weave.weft} opacity="0.8" />
      <rect x="0" y={H - 9} width={W} height="1" fill={weave.weft} opacity="0.8" />
      <path d={fringe.join('')} fill={weave.ground} />
    </svg>
  )
}
