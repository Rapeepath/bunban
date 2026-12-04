import { useState } from 'react'
import { KhitBand, KhitMotif } from '../components/Khit'
import { Photo } from '../components/Photo'
import { Share } from '../components/Share'
import { SITE } from '../data/site'
import { MILESTONES, WORKS } from '../data/works'
import { useAudience } from '../lib/audience'
import { yearOf } from '../lib/format'
import { Link, useLang } from '../lib/i18n'
import { MOTIF_NAMES, type MotifName } from '../lib/khit'
import { tie } from '../lib/tie'
import type { Bi } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

const MOTIFS: Record<MotifName, { name: Bi; text: Bi }> = {
  diamond: {
    name: { th: 'ข้าวหลามตัด', en: 'Diamond' },
    text: { th: 'ลายพื้นฐานที่สุดของผ้าขิด ใช้บนเว็บเป็นลายประจำสาโท กข6', en: 'The most basic khit pattern. On this site it marks our RD6 rice.' },
  },
  flower: {
    name: { th: 'ดอกแก้ว', en: 'Dok kaew flower' },
    text: { th: 'ดอกไม้แปดกลีบ ลายที่ช่างทอหัดกันเป็นลายแรก ๆ', en: 'An eight-petal flower, one of the first patterns a weaver learns.' },
  },
  heart: {
    name: { th: 'หัวใจ', en: 'Heart' },
    text: { th: 'ลายที่เราทอขึ้นใหม่ให้ชื่อหวานใจ ใช้เป็นโลโก้', en: 'A new pattern we wove for the name Waanjai ("sweetheart"). It is our logo.' },
  },
  zigzag: {
    name: { th: 'นาค', en: 'Naga' },
    text: { th: 'เส้นหยักแบบตัวนาค สัตว์ในตำนานที่ผูกกับน้ำและนาข้าว', en: 'The zigzag of the naga, the mythical serpent of water and rice fields.' },
  },
  hook: {
    name: { th: 'ขอ', en: 'Hook' },
    text: { th: 'ตะขอที่เกี่ยวกันเป็นวง หมายถึงการเกี่ยวดองเป็นญาติมิตร', en: 'Hooks linked in a ring: families and friends bound together.' },
  },
  grain: {
    name: { th: 'เมล็ดข้าว', en: 'Rice grain' },
    text: { th: 'ลายเล็กที่สุดในชุด ใช้กับเครื่องดื่มทุ่งหอมทุกตัว', en: 'The smallest pattern in the set, used on every Thung Hom drink.' },
  },
}

function MotifSpecimen() {
  const { t, pick } = useLang()
  const [picked, setPicked] = useState<MotifName>('heart')
  return (
    <div className="specimen">
      <div className="specimen__big" aria-hidden="true">
        <KhitMotif name={picked} size={180} color="var(--pink)" />
      </div>
      <div>
        <fieldset className="specimen__pick">
          <legend className="sr-only">{t('เลือกลาย', 'Choose a pattern')}</legend>
          {MOTIF_NAMES.map((m) => (
            <label key={m} className="choice">
              <input type="radio" name="motif" value={m} checked={picked === m} onChange={() => setPicked(m)} />
              <span>{pick(MOTIFS[m].name)}</span>
            </label>
          ))}
        </fieldset>
        <p className="specimen__text" aria-live="polite">
          <strong>{t(`ลาย${MOTIFS[picked].name.th}`, `${MOTIFS[picked].name.en} pattern`)}</strong> {pick(MOTIFS[picked].text)}
        </p>
      </div>
    </div>
  )
}

/** Milestones and past work (UC04) */
function Works() {
  const { lang, t, pick } = useLang()
  return (
    <section id="work" className="band" aria-labelledby="work-title">
      <div className="wrap">
        <div className="band__head">
          <h2 id="work-title">{t('ผลงานของเรา', 'Our work so far')}</h2>
          <p>{t('สิ่งที่เราทำมาแล้ว ตั้งแต่ครัวที่บ้านเป็ดจนถึงหน้าร้านในเมือง', 'What we have done, from a kitchen in Ban Pet to a shop in town.')}</p>
        </div>
        {SITE.sampleContent && (
          <p className="notice notice--warn works__note">
            {t('ไทม์ไลน์และผลงานในส่วนนี้เป็นข้อมูลตัวอย่าง รอข้อมูลจริงจากบริษัท', 'The timeline and work below are sample content until the company sends its own.')}
          </p>
        )}
        <ol className="timeline">
          {MILESTONES.map((m) => (
            <li key={m.year}>
              <p className="timeline__year">{yearOf(m.year, lang)}</p>
              <div>
                <h3>{pick(m.title)}</h3>
                <p>{tie(pick(m.text))}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="wrap">
        <h3 className="related__title works__title">{t('งานที่เราทำ', 'What we do')}</h3>
        <ul className="works">
          {WORKS.map((w) => (
            <li key={w.id} className="work">
              <Photo slug={w.photo} className="work__img" />
              <h4 className="work__title">{pick(w.title)}</h4>
              <p>{tie(pick(w.text))}</p>
              <ul>
                {w.facts.map((f) => (
                  <li key={f.en}>{pick(f)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="works__more">
          <Link to="/catering" className="btn btn--primary">
            {t('จ้างเราไปจัดงานของคุณ', 'Book us for your event')}
          </Link>
        </p>
      </div>
    </section>
  )
}

export default function StoryPage() {
  const { isAdult } = useAudience()
  const { t } = useLang()
  useTitle(t('เรื่องราวและผลงาน', 'Our story and work'))

  const steps = isAdult
    ? [
        {
          title: t('ข้าวจากนา', 'Rice from the fields'),
          text: t('ข้าวเหนียว กข6 และข้าวก่ำจากเครือข่ายชาวนาที่ขายข้าวให้เราตรงทุกฤดู', 'RD6 sticky rice and black sticky rice, bought straight from our farmers every season.'),
        },
        {
          title: t('นึ่งและคลุกลูกแป้ง', 'Steam and mix in the starter'),
          text: t('ข้าวนึ่งสุกผึ่งให้เย็น แล้วคลุกลูกแป้งที่ทำเองจากแป้งข้าวและสมุนไพร', 'Steamed rice is cooled, then mixed with our own starter cakes of rice flour and herbs.'),
        },
        {
          title: t('หมักในไห', 'Ferment in clay jars'),
          text: t('ข้าวหมักในไหดินเผา 2 ถึง 4 สัปดาห์ ทุกไหมีบันทึกวันที่และอุณหภูมิ', 'The rice ferments in clay jars for 2 to 4 weeks. Every jar has its date and temperature logged.'),
        },
        {
          title: t('คั้นและบรรจุ', 'Press and bottle'),
          text: t('คั้นน้ำสาโทออกจากกากข้าว บรรจุขวด แล้วเก็บในห้องเย็น', 'The sato is pressed from the rice, bottled and kept in a cold room.'),
        },
      ]
    : [
        {
          title: t('เก็บจากนาและสวน', 'From fields and gardens'),
          text: t('ข้าว หมากเม่า ตะไคร้ และใบเตย จากชาวนาและชาวสวนในภาคอีสาน', 'Rice, mak mao berries, lemongrass and pandan from farmers and growers in Isan.'),
        },
        {
          title: t('ล้างและต้ม', 'Wash and brew'),
          text: t('สมุนไพรสดต้มทุกรอบการผลิต ข้าวกล้องเพาะงอกก่อนบด', 'Fresh herbs are brewed for every batch; brown rice is sprouted before milling.'),
        },
        { title: t('ปรุงรส', 'Season'), text: t('หวานน้อย ให้รสของข้าวและผลไม้นำ', 'Lightly sweetened, so the rice and fruit come first.') },
        { title: t('บรรจุ', 'Fill'), text: t('บรรจุกระป๋องและขวดแก้ว แล้วเก็บในห้องเย็น', 'Filled into cans and glass bottles, then kept in a cold room.') },
      ]

  return (
    <>
      <header className="page-head page-head--photo">
        <Photo slug="isan-ricefield" alt="" className="page-head__img" eager />
        <div className="wrap page-head__copy">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('เรื่องราวและผลงาน', 'Story & work')}</li>
          </ol>
          <h1>{t('ข้าวเหนียวเดิม ลายผ้าเดิม เล่าด้วยภาษาของคนรุ่นเรา', 'The same sticky rice, the same cloth, told in our own words')}</h1>
        </div>
      </header>
      <KhitBand motifs={['diamond', 'heart', 'diamond', 'flower']} cell={4} />

      <section className="band" aria-labelledby="who">
        <div className="wrap story-cols">
          <div className="prose">
            <h2 id="who">{t(`${SITE.brand}คือใคร`, `Who is ${SITE.brandEn}?`)}</h2>
            <p>
              {t(
                'เราคือคนอีสานรุ่นใหม่กลุ่มหนึ่งที่โตมากับข้าวเหนียวในกระติบ เสียงแคนในงานบุญ และผ้าซิ่นของแม่ พอออกไปทำงานในเมือง เราเห็นว่าของเหล่านี้ถูกเล่าแบบเดิมซ้ำ ๆ จนคนรุ่นเราไม่ค่อยหยิบมาเล่าต่อ',
                'We are a group of young people from Isan who grew up with sticky rice in a woven basket, the sound of the khaen at village festivals and our mothers’ handwoven skirts. When we moved to the city for work, we saw these things told the same old way, until our generation stopped passing them on.',
              )}
            </p>
            <p>
              {t(
                `${SITE.brand}จึงเริ่มจากของที่บ้านเรามีอยู่แล้ว คือข้าว ผลไม้ป่า สมุนไพรข้างครัว และลายผ้า แล้วทำให้มันเป็นเรื่องที่คนรุ่นเราอยากหยิบไปเล่าให้เพื่อนฟัง ชื่อบุญบ้านมาจากงานบุญของหมู่บ้าน วันที่ทุกบ้านเอาของดีมาแบ่งกัน`,
                `So ${SITE.brandEn} starts with what our homes already have: rice, wild fruit, kitchen-garden herbs and woven patterns, and turns them into stories our friends want to pass on. "Boon Baan" is the village merit-making festival, the day every household brings its best to share.`,
              )}
            </p>
          </div>
          <div className="prose">
            <h2>{t('ผูกเสี่ยว', 'Phuk siao')}</h2>
            <p>
              {t(
                'ในอีสาน เพื่อนสองคนที่รักกันมากจะผูกเสี่ยว คือผูกข้อมือให้กันต่อหน้าผู้ใหญ่ แล้วนับถือกันเป็นเพื่อนตายไปจนถึงลูกหลาน',
                'In Isan, two close friends can tie phuk siao: they tie cotton round each other’s wrists in front of their elders and stay friends for life, down to their grandchildren.',
              )}
            </p>
            <blockquote>
              {t(
                'เราอยากให้ทุกอย่างที่เราทำเป็นเรื่องที่เพื่อนเล่าให้เพื่อนฟัง ไม่ใช่โฆษณาที่ตะโกนใส่กัน',
                'We want everything we make to be something friends tell friends about, not an advert shouting at you.',
              )}
            </blockquote>
          </div>
        </div>
      </section>

      <Works />

      <section className="band band--indigo" aria-labelledby="khit">
        <div className="wrap">
          <div className="band__head">
            <h2 id="khit">{t('ลายขิดที่เราใช้', 'The khit patterns we use')}</h2>
            <p>
              {t(
                'ขิดคือการทอแบบยกเส้นด้ายทีละเส้นให้เกิดลาย ทุกลายบนเว็บนี้วาดบนตารางเส้นด้ายแบบเดียวกัน',
                'Khit is weaving that lifts threads one at a time to build a pattern. Every pattern on this site is drawn on the same thread grid.',
              )}
            </p>
          </div>
          <MotifSpecimen />
        </div>
      </section>

      <section className="band" aria-labelledby="make">
        <div className="wrap">
          <div className="band__head">
            <h2 id="make">{isAdult ? t('จากนาถึงขวด', 'From field to bottle') : t('จากนาถึงกระป๋อง', 'From field to can')}</h2>
            <p>
              {isAdult
                ? t('ขั้นตอนการทำสาโทของเรา ทำในโรงหมักที่ขอนแก่น', 'How our sato is made, at our brewhouse in Khon Kaen.')
                : t('ขั้นตอนการทำเครื่องดื่มทุ่งหอม ทำในโรงหมักและห้องเรียนที่ขอนแก่น', 'How Thung Hom drinks are made, at our brewhouse and classroom in Khon Kaen.')}
            </p>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--rice" aria-labelledby="promise">
        <div className="wrap">
          <div className="band__head">
            <h2 id="promise">{t('สิ่งที่เรายึดไว้', 'What we hold to')}</h2>
          </div>
          <ul className="icon-list icon-list--3">
            <li>
              <KhitMotif name="grain" size={28} color="var(--pink-ink)" />
              <h3>{t('ซื้อข้าวตรงจากชาวนา', 'Rice bought straight from farmers')}</h3>
              <p>{t('รู้ว่าข้าวทุกกระสอบมาจากแปลงไหน และจ่ายราคาที่ตกลงกันก่อนปลูก', 'We know which field every sack comes from, and pay a price agreed before planting.')}</p>
            </li>
            <li>
              <KhitMotif name="flower" size={28} color="var(--pink-ink)" />
              <h3>{t('ให้เครดิตช่างทอ', 'Weavers get the credit')}</h3>
              <p>{t('ลายผ้าบนของที่ระลึกมาจากกลุ่มทอผ้า ชื่อกลุ่มอยู่บนป้ายทุกชิ้น', 'Patterns on our merchandise come from weaving groups, named on every tag.')}</p>
            </li>
            <li>
              <KhitMotif name="heart" size={28} color="var(--pink-ink)" />
              <h3>{isAdult ? t('ดื่มอย่างรับผิดชอบ', 'Responsibility first') : t('ทุกวัยมีที่ยืน', 'Something for every age')}</h3>
              <p>
                {isAdult
                  ? t('ไม่ขายให้ผู้มีอายุต่ำกว่า 20 ปี ไม่ขายออนไลน์ และชวนให้ดื่มแล้วไม่ขับ', 'No sales to anyone under 20, no sales online, and never drink and drive.')
                  : t('เครื่องดื่มทุ่งหอมไม่มีแอลกอฮอล์ ทำให้ทุกคนในบ้านดื่มด้วยกันได้', 'Thung Hom drinks are alcohol-free, so the whole family can share them.')}
              </p>
            </li>
          </ul>
          <div className="story-share">
            <Share title={t(`เรื่องของ${SITE.brand}`, `The story of ${SITE.brandEn}`)} path="/story" />
          </div>
        </div>
      </section>
    </>
  )
}
