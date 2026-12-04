import { useEffect, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { KhitBand, KhitMotif } from '../components/Khit'
import { DemoTopBar, LangSwitch, markKeyboardNavigation } from '../components/Layout'
import { consumeAgeDestination, useAudience } from '../lib/audience'
import { useLang } from '../lib/i18n'
import { themeOf, useSyncThemeAttribute, useTheme } from '../lib/theme'
import { useTitle } from '../lib/useTitle'

export default function AgeGatePage() {
  const { setAudience } = useAudience()
  const { lang, t } = useLang()
  const { pathname } = useLocation()
  const theme = useTheme()
  const activeTheme = themeOf(pathname) ?? '1'
  const navigate = useNavigate()
  useSyncThemeAttribute(activeTheme)
  useTitle(null)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  function choose(status: 'adult' | 'minor', event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) markKeyboardNavigation('*')
    setAudience(status)
    const fallback = lang === 'en' ? `/${activeTheme}/en/home/` : `/${activeTheme}/home/`
    navigate(consumeAgeDestination(fallback), { replace: true })
  }

  return (
    <>
      <DemoTopBar />
      <main id="main" tabIndex={-1}>
        <section className="view age-view" id="age" data-page="age" aria-labelledby="age-title">
          <div className="age-lang-bar">
            <LangSwitch />
          </div>
          <div className="container age-card">
            <div className="age-seal" aria-label={t('ชื่อบุญบ้านหวานใจ ใช้แทนตราชั่วคราว', 'Boon Baan Waanjai temporary logo stand-in')} role="img">
              <div className="age-seal-content">
                {theme.id === '1' && <KhitMotif name="heart" size={32} color={theme.heartColor} />}
                <b>
                  {t(
                    <>
                      บุญบ้าน
                      <br />
                      หวานใจ
                    </>,
                    <>
                      Boon Baan
                      <br />
                      Waanjai
                    </>,
                  )}
                </b>
                <span>{t('ชื่อและตราตัวอย่าง [A1 / A4]', 'Sample brand & logo [A1 / A4]')}</span>
              </div>
            </div>
            <div className="age-copy">
              <h1 id="age-title" tabIndex={-1}>
                {t('ก่อนเข้าชมเว็บไซต์', 'Before entering this website')}
              </h1>
              <p>
                {t(
                  'เนื้อหาบางส่วนเกี่ยวข้องกับผลิตภัณฑ์ที่มีแอลกอฮอล์ โปรดยืนยันว่ามีอายุครบ 20 ปีบริบูรณ์',
                  'Some content relates to alcoholic beverages. Please confirm whether you are 20 years of age or older.',
                )}
              </p>
              <p className="age-disclaimer">
                {t(
                  'การเลือกอายุต่ำกว่า 20 ปี ยังเข้าชมเว็บไซต์ได้ โดยจะแสดงเฉพาะหมวดที่ไม่มีแอลกอฮอล์และสินค้าวัฒนธรรม',
                  'Visitors under 20 can still browse the website; only non-alcoholic beverages and cultural products will be shown.',
                )}
              </p>
              <form className="age-actions" aria-label={t('ยืนยันช่วงอายุ', 'Confirm age range')} onSubmit={(e) => e.preventDefault()}>
                <button className="age-choice" type="submit" name="age" value="adult" onClick={(e) => choose('adult', e)}>
                  {t('อายุ 20 ปีขึ้นไป', 'Aged 20 or older')}
                </button>
                <button
                  className="age-choice age-choice-secondary"
                  type="submit"
                  name="age"
                  value="under20"
                  onClick={(e) => choose('minor', e)}
                >
                  {t('อายุต่ำกว่า 20 ปี', 'Under 20')}
                </button>
              </form>
              <p className="age-note" id="age-gate-status" role="status" aria-live="polite">
                {t('เลือกช่วงอายุเพื่อเข้าชมเนื้อหาที่เหมาะสมกับสถานะของคุณ', 'Select your age range to view age-appropriate content.')}
              </p>
            </div>
          </div>
          <details className="age-advice">
            <summary>{t('คำแนะนำ UX สำหรับแบบเดโมนี้ ไม่ใช่ข้อความเว็บไซต์จริง', 'UX note for this demo (not live copy)')}</summary>
            <p>
              {t(
                'ผู้ใช้คือผู้ชมทั่วไปและลูกค้าธุรกิจ งานหลักคือยืนยันช่วงอายุเพื่อเข้าเนื้อหาที่เหมาะสมตามข้อกำหนดทางกฎหมาย [K1] จึงแยกการตัดสินใจออกมาก่อนเว็บไซต์ จุดที่อาจสับสนคือผู้ต่ำกว่า 20 อาจเข้าใจว่าเข้าต่อไม่ได้ จึงบอกผลลัพธ์ไว้ข้างปุ่ม ใช้ตัวอักษรใหญ่ สีตัดกัน ปุ่มสูงอย่างน้อย 54px และโฟกัสคีย์บอร์ดชัด',
                'Visitors must confirm their age before viewing alcoholic product categories [K1]. Under-20 visitors are explicitly told they can still enter and browse non-alcoholic & cultural lines.',
              )}
            </p>
          </details>
        </section>
        {theme.id === '1' && (
          <KhitBand
            motifs={['diamond', 'flower', 'heart', 'flower']}
            weft={theme.khitWeft}
            accent={theme.khitAccent}
            cell={5}
            className="age-khit"
          />
        )}
      </main>
    </>
  )
}
