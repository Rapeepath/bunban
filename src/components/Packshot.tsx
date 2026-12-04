import { SITE } from '../data/site'
import { useLang } from '../lib/i18n'
import { motif, motifPath, MOTIF_NAMES, type MotifName } from '../lib/khit'
import type { Product } from '../lib/types'
import { KhitSwatch } from './Khit'

/** Colour of what is inside each bottle (glass reads as the liquid behind it) */
const LIQUID: Record<string, string> = {
  'sato-rd6': '#ece4d0',
  'sato-khao-kam': '#5a1838',
  'sato-bottle-ferment': '#efe7cf',
  'sato-mak-mao': '#8f1d3f',
  'germinated-rice-drink': '#eadcc0',
  'butterfly-pea-lime': '#3646a8',
}

function MotifRow({ name, color, x, y, scale, count, gap = 3 }: { name: MotifName; color: string; x: number; y: number; scale: number; count: number; gap?: number }) {
  const m = motif(name)
  const w = (m.w + gap) * count - gap
  return (
    <g transform={`translate(${x - (w * scale) / 2} ${y}) scale(${scale})`} shapeRendering="crispEdges">
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={motifPath(name, i * (m.w + gap), 0)} fill={color} />
      ))}
    </g>
  )
}

function Label({ text, x, y, color, size }: { text: string; x: number; y: number; color: string; size?: number }) {
  const fs = size ?? (text.length > 8 ? 10 : 13)
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={fs} style={{ fontFamily: 'var(--font-display)' }}>
      {text}
    </text>
  )
}

const shadow = <ellipse cx="100" cy="291" rx="52" ry="5" fill="rgba(16,22,74,.16)" />
const shine = (x: number, y1: number, y2: number) => (
  <path d={`M${x} ${y1}V${y2}`} stroke="#fff" strokeOpacity=".38" strokeWidth="5" strokeLinecap="round" />
)

function Swing({ p }: { p: Product }) {
  const w = p.weave
  return (
    <>
      {shadow}
      <path d="M72 288Q60 288 60 276V150C60 120 86 112 88 92V56h24v36c2 20 28 28 28 58v126q0 12-12 12z" fill={LIQUID[p.slug] ?? '#e6e0cf'} stroke="rgba(16,22,74,.35)" strokeWidth="1.5" />
      <path d="M84 72l8-28M116 72l-8-28" stroke="#9aa0b5" strokeWidth="2" fill="none" />
      <rect x="86" y="38" width="28" height="16" rx="3" fill="#ebe6dc" stroke="rgba(16,22,74,.3)" />
      <rect x="87" y="53" width="26" height="4" fill="#c0215c" />
      <rect x="60" y="166" width="80" height="92" fill={w.ground} />
      <MotifRow name={w.motif} color={w.weft} x={100} y={176} scale={2} count={3} />
      <Label text={p.labelText} x={100} y={238} color={w.weft} />
      {shine(68, 156, 272)}
    </>
  )
}

function Longneck({ p }: { p: Product }) {
  const w = p.weave
  return (
    <>
      {shadow}
      <path d="M76 288q-8 0-8-10V158c0-26 22-30 23-54V70h18v34c1 24 23 28 23 54v120q0 10-8 10z" fill={LIQUID[p.slug] ?? '#e6e0cf'} stroke="rgba(16,22,74,.35)" strokeWidth="1.5" />
      <rect x="88" y="60" width="24" height="11" rx="2" fill={w.weft} />
      <rect x="91" y="90" width="18" height="14" fill={w.ground} />
      <rect x="68" y="178" width="64" height="80" fill={w.ground} />
      <MotifRow name={w.motif} color={w.weft} x={100} y={188} scale={1.6} count={3} />
      <Label text={p.labelText} x={100} y={240} color={w.weft} size={p.labelText.length > 6 ? 10 : 12} />
      {shine(75, 166, 274)}
    </>
  )
}

function Can({ p }: { p: Product }) {
  const { t } = useLang()
  const w = p.weave
  return (
    <>
      {shadow}
      <rect x="62" y="110" width="76" height="178" rx="9" fill={w.ground} stroke="rgba(16,22,74,.3)" strokeWidth="1.5" />
      <rect x="65" y="102" width="70" height="12" rx="5" fill="#c9ccd8" />
      <rect x="62" y="166" width="76" height="62" fill={w.weft} />
      <MotifRow name="grain" color="#fff" x={100} y={176} scale={2.4} count={4} gap={2} />
      <text x="100" y="146" textAnchor="middle" fill="#2b774a" fontSize="15" style={{ fontFamily: 'var(--font-display)' }}>
        {SITE.softBrand}
      </text>
      <Label text={p.labelText} x={100} y={218} color="#fff" size={p.labelText.length > 8 ? 10 : 12} />
      <text x="100" y="262" textAnchor="middle" fill={w.weft} fontSize="9" fontWeight="600" style={{ fontFamily: 'var(--font-body)' }}>
        {t('ไม่มีแอลกอฮอล์', 'alcohol-free')}
      </text>
      {shine(70, 120, 278)}
    </>
  )
}

function Small({ p }: { p: Product }) {
  const w = p.weave
  return (
    <>
      {shadow}
      <path d="M74 288q-8 0-8-10V170c0-20 18-24 18-38v-10h32v10c0 14 18 18 18 38v108q0 10-8 10z" fill={LIQUID[p.slug] ?? '#e6e0cf'} stroke="rgba(16,22,74,.35)" strokeWidth="1.5" />
      <rect x="81" y="106" width="38" height="17" rx="3" fill={w.weft} />
      <rect x="66" y="194" width="68" height="70" fill={w.ground} />
      <text x="100" y="214" textAnchor="middle" fill="#2b774a" fontSize="12" style={{ fontFamily: 'var(--font-display)' }}>
        {SITE.softBrand}
      </text>
      <MotifRow name="grain" color={w.weft} x={100} y={222} scale={1.6} count={5} gap={2} />
      <Label text={p.labelText} x={100} y={254} color={w.weft} size={10} />
      {shine(73, 178, 276)}
    </>
  )
}

function Tee({ p }: { p: Product }) {
  const w = p.weave
  return (
    <>
      {shadow}
      <path d="M60 70c12 20 68 20 80 0l20 8 26 42-30 18-12-16v160H56V122l-12 16-30-18 26-42z" fill={w.ground} />
      <path d="M62 72c12 17 64 17 76 0" stroke={w.weft} strokeOpacity=".5" strokeWidth="3" fill="none" />
      <MotifRow name={w.motif} color={w.weft} x={100} y={128} scale={5} count={1} />
      <MotifRow name="diamond" color={w.accent ?? w.weft} x={100} y={186} scale={1.4} count={5} gap={2} />
    </>
  )
}

function Tote({ p }: { p: Product }) {
  const w = p.weave
  return (
    <>
      {shadow}
      <path d="M74 132c0-70 52-70 52 0" stroke={w.ground} strokeWidth="7" fill="none" />
      <rect x="46" y="122" width="108" height="164" rx="4" fill={w.ground} />
      <path d="M50 136h100" stroke={w.weft} strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="4 3" />
      <MotifRow name={w.motif} color={w.weft} x={100} y={170} scale={3.6} count={2} gap={3} />
      <MotifRow name={w.motif} color={w.accent ?? w.weft} x={100} y={220} scale={3.6} count={2} gap={3} />
    </>
  )
}

function Cloth({ p }: { p: Product }) {
  const w = p.weave
  const stripes = Array.from({ length: 8 }, (_, i) => i)
  return (
    <>
      {shadow}
      <defs>
        <clipPath id={`cloth-${p.slug}`}>
          <rect x="28" y="150" width="144" height="134" rx="6" />
        </clipPath>
      </defs>
      <g clipPath={`url(#cloth-${p.slug})`}>
        <rect x="28" y="150" width="144" height="134" fill={w.ground} />
        {stripes.map((i) => (
          <rect key={'v' + i} x={34 + i * 18} y="150" width="7" height="134" fill={w.weft} opacity=".85" />
        ))}
        {stripes.map((i) => (
          <rect key={'h' + i} x="28" y={156 + i * 18} width="144" height="7" fill={w.accent ?? w.weft} opacity=".55" />
        ))}
        <rect x="28" y="196" width="144" height="3" fill="rgba(0,0,0,.18)" />
        <rect x="28" y="240" width="144" height="3" fill="rgba(0,0,0,.18)" />
      </g>
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={30 + i * 6.4} y="283" width="1.6" height={6 + (i % 3) * 2} fill={w.ground} />
      ))}
    </>
  )
}

function Sticker({ p }: { p: Product }) {
  const colors = ['#ee4d87', '#1c2566', '#2b774a', '#c0215c', '#2c3888', '#a8741a']
  return (
    <>
      {shadow}
      <rect x="40" y="70" width="120" height="216" rx="8" fill="#fff" stroke="rgba(16,22,74,.25)" strokeWidth="1.5" />
      {MOTIF_NAMES.map((name, i) => {
        const cx = 70 + (i % 2) * 60
        const cy = 108 + Math.floor(i / 2) * 68
        const m = motif(name)
        const s = 3.4
        return (
          <g key={name}>
            <circle cx={cx} cy={cy} r="25" fill={p.weave.ground} />
            <g transform={`translate(${cx - (m.w * s) / 2} ${cy - (m.h * s) / 2}) scale(${s})`} shapeRendering="crispEdges">
              <path d={motifPath(name)} fill={colors[i]} />
            </g>
          </g>
        )
      })}
    </>
  )
}

const SHAPES = { swing: Swing, longneck: Longneck, can: Can, small: Small, tee: Tee, tote: Tote, cloth: Cloth, sticker: Sticker }

/** A drawn packshot of a non-alcoholic drink or a piece of merch */
export function Packshot({ product, className }: { product: Product; className?: string }) {
  const { t } = useLang()
  const Shape = SHAPES[product.shape]
  return (
    <svg
      className={['packshot', className].filter(Boolean).join(' ')}
      viewBox="0 0 200 300"
      role="img"
      aria-label={t(`ภาพวาด${product.name}`, `Illustration of ${product.name}`)}
    >
      <Shape p={product} />
    </svg>
  )
}

/**
 * What a product looks like on the site. A sato shows its woven signature instead of its bottle unless
 * the company has switched packshots on (see SITE.showAlcoholPackshots).
 */
export function ProductVisual({ product, className }: { product: Product; className?: string }) {
  const { t } = useLang()
  if (product.alcohol && !SITE.showAlcoholPackshots) {
    return <KhitSwatch weave={product.weave} label={t(`ลายประจำตัวของ${product.name}`, `Woven signature of ${product.name}`)} className={className} />
  }
  return <Packshot product={product} className={className} />
}
