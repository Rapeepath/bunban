import { motif, motifPath } from '../lib/khit'

const CELL = 11 // a 9×9 motif plus a 1-thread margin on each side

/**
 * The home page's one moment of motion: a big woven heart (หวานใจ) built from small khit motifs, rows
 * appearing from the bottom up the way cloth grows on a loom. Static under reduced motion.
 */
export function HeroLoom() {
  const heart = motif('heart')
  const filled = new Set(heart.cells.map(([x, y]) => `${x},${y}`))
  const rows = Array.from({ length: heart.h }, (_, y) => y)
  const W = heart.w * CELL
  const H = heart.h * CELL

  return (
    <svg className="hero-loom" viewBox={`-4 -4 ${W + 8} ${H + 8}`} aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      <defs>
        <pattern id="loom-a" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
          <path d={motifPath('diamond', 1, 1)} fill="var(--pink)" />
        </pattern>
        <pattern id="loom-b" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
          <path d={motifPath('flower', 1, 1)} fill="var(--turmeric)" />
        </pattern>
        <pattern id="loom-c" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
          <path d="M5 5h1v1H5z" fill="var(--indigo-700)" />
        </pattern>
      </defs>
      {rows.map((y) => (
        <g key={y} className="hero-loom__row" style={{ ['--i' as string]: heart.h - 1 - y }}>
          {Array.from({ length: heart.w }, (_, x) => {
            const on = filled.has(`${x},${y}`)
            const fill = on ? ((x + y) % 2 ? 'url(#loom-b)' : 'url(#loom-a)') : 'url(#loom-c)'
            return <rect key={x} x={x * CELL} y={y * CELL} width={CELL} height={CELL} fill={fill} />
          })}
        </g>
      ))}
    </svg>
  )
}
