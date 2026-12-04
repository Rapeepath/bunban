/**
 * ขิด (khit) is Isan supplementary-weft weaving: every motif is a grid of lifted threads. The site's
 * pattern system draws motifs the same way, one square per thread, so labels, bands and the logo all
 * share the loom's pixel grid.
 */
export type MotifName = 'diamond' | 'flower' | 'heart' | 'zigzag' | 'hook' | 'grain'

const RAW: Record<MotifName, string[]> = {
  // ข้าวหลามตัด: nested diamond
  diamond: [
    '....#....',
    '...#.#...',
    '..#.#.#..',
    '.#.#.#.#.',
    '#.#.#.#.#',
    '.#.#.#.#.',
    '..#.#.#..',
    '...#.#...',
    '....#....',
  ],
  // ดอกแก้ว: eight-pointed flower with an open centre
  flower: [
    '#...#...#',
    '.#..#..#.',
    '..#.#.#..',
    '...#.#...',
    '####.####',
    '...#.#...',
    '..#.#.#..',
    '.#..#..#.',
    '#...#...#',
  ],
  // หัวใจ: the brand's "sweetheart"
  heart: [
    '.##...##.',
    '####.####',
    '#########',
    '#########',
    '.#######.',
    '..#####..',
    '...###...',
    '....#....',
  ],
  // นาค: serpent zigzag
  zigzag: [
    '#.......#',
    '##.....##',
    '.##...##.',
    '..##.##..',
    '...###...',
    '....#....',
  ],
  // ขอ: hooked diamond
  hook: [
    '..##.##..',
    '.#..#..#.',
    '#.#...#.#',
    '#..#.#..#',
    '.#..#..#.',
    '#..#.#..#',
    '#.#...#.#',
    '.#..#..#.',
    '..##.##..',
  ],
  // เมล็ดข้าว: rice grain
  grain: [
    '..#..',
    '.###.',
    '.###.',
    '.###.',
    '..#..',
  ],
}

export interface Motif {
  w: number
  h: number
  cells: [number, number][]
}

const cache = new Map<MotifName, Motif>()

export function motif(name: MotifName): Motif {
  let m = cache.get(name)
  if (!m) {
    const rows = RAW[name]
    const cells: [number, number][] = []
    rows.forEach((row, y) => [...row].forEach((c, x) => c === '#' && cells.push([x, y])))
    m = { w: rows[0].length, h: rows.length, cells }
    cache.set(name, m)
  }
  return m
}

/** One SVG path for a motif, in cell units, offset by (ox, oy). Adjacent cells merge visually. */
export function motifPath(name: MotifName, ox = 0, oy = 0): string {
  return motif(name)
    .cells.map(([x, y]) => `M${x + ox} ${y + oy}h1v1h-1z`)
    .join('')
}

export const MOTIF_NAMES = Object.keys(RAW) as MotifName[]
