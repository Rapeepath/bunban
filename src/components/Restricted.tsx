import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import { KhitMotif } from './Khit'

/** What under-20 visitors see in place of a page about the sato */
export function Restricted() {
  const { audience } = useAudience()
  const { t } = useLang()
  return (
    <section className="band restricted">
      <div className="wrap restricted__inner">
        <KhitMotif name="heart" size={56} color="var(--pink)" />
        <h1>
          {audience === null
            ? t('ขอถามอายุก่อนนะ', 'First, may we ask your age?')
            : t('หน้านี้สำหรับผู้มีอายุ 20 ปีขึ้นไป', 'This page is for people aged 20 and over')}
        </h1>
        <p className="lede">
          {t(
            'หน้านี้มีข้อมูลเรื่องสาโทซึ่งเป็นเครื่องดื่มแอลกอฮอล์ ลองดูเครื่องดื่มทุ่งหอมที่ไม่มีแอลกอฮอล์ หรือของที่ระลึกลายขิดของเราแทน',
            'This page is about sato, which is an alcoholic drink. Have a look at our alcohol-free Thung Hom drinks or our khit-woven merchandise instead.',
          )}
        </p>
        <div className="btn-row">
          <Link className="btn btn--primary" to="/products?kind=soft">
            {t('ดูเครื่องดื่มทุ่งหอม', 'See Thung Hom drinks')}
          </Link>
          <Link className="btn btn--ghost" to="/products?kind=merch">
            {t('ดูของที่ระลึก', 'See merchandise')}
          </Link>
        </div>
      </div>
    </section>
  )
}
