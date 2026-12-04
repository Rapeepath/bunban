import { Fragment, type ReactNode } from 'react'

/**
 * Thai has no spaces between words and Chrome's dictionary doesn't know our names, so "ทุ่งหอม" can break
 * as "ทุ่ง / หอม" at a line end. tie() keeps the site's own names and a few compound words in one piece.
 */
const TIED = /(บุญบ้านหวานใจ|บุญบ้าน|ทุ่งหอม|หวานใจ|ลายขิด|ข้าวเหนียว|ข้าวก่ำ|หมากเม่า|ผูกเสี่ยว|อีสานรุ่นใหม่|แอลกอฮอล์)/

export function tie(text: string): ReactNode {
  const parts = text.split(TIED)
  if (parts.length === 1) return text
  return parts.map((p, i) =>
    i % 2 ? (
      <span key={i} className="nowrap">
        {p}
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  )
}
