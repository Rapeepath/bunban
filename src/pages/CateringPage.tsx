import { MockForm } from '../components/FormKit'
import { KhitBand, KhitMotif } from '../components/Khit'
import { Photo } from '../components/Photo'
import { useAudience } from '../lib/audience'
import { Link, useLang } from '../lib/i18n'
import type { MotifName } from '../lib/khit'
import type { Bi } from '../lib/types'
import { useTitle } from '../lib/useTitle'
import './InfoPages.css'

const EVENTS: { motif: MotifName; title: Bi; text: Bi }[] = [
  {
    motif: 'flower',
    title: { th: 'งานบุญและงานบวช', en: 'Merit-making and ordinations' },
    text: { th: 'น้ำสมุนไพรเย็น ๆ สำหรับแขกที่มาช่วยงานตั้งแต่เช้าจรดเย็น', en: 'Cold herbal drinks for the guests who help out from morning to evening.' },
  },
  {
    motif: 'heart',
    title: { th: 'งานแต่ง', en: 'Weddings' },
    text: { th: 'บาร์เครื่องดื่มต้อนรับแขก ตกแต่งด้วยผ้าลายขิดให้เข้ากับธีมงาน', en: 'A drinks bar to welcome your guests, dressed in khit-woven cloth to suit the theme.' },
  },
  {
    motif: 'diamond',
    title: { th: 'งานเลี้ยงบริษัท', en: 'Company events' },
    text: {
      th: 'ปีใหม่ สัมมนา หรือเลี้ยงขอบคุณลูกค้า พร้อมเวิร์กช็อปให้ทีมทำกิจกรรมร่วมกัน',
      en: 'New Year parties, seminars or thank-you dinners for clients, with a workshop your team can do together.',
    },
  },
  {
    motif: 'hook',
    title: { th: 'เปิดตัวและอีเวนต์', en: 'Launches and events' },
    text: { th: 'บูธเครื่องดื่มในงานแสดงสินค้า งานเทศกาล และงานเปิดร้าน', en: 'Drinks stands at trade fairs, festivals and shop openings.' },
  },
]

export default function CateringPage() {
  const { isAdult } = useAudience()
  const { t, pick } = useLang()
  useTitle(t('จัดเลี้ยง', 'Catering'))

  const packages = [
    {
      title: t('บาร์ทุ่งหอม', 'Thung Hom bar'),
      text: t(
        'เครื่องดื่มไม่มีแอลกอฮอล์ 3 รสจากทุ่งหอม น้ำแข็ง แก้ว และทีมงานประจำบาร์ตลอดงาน',
        'Three alcohol-free Thung Hom drinks, with ice, glasses and bar staff for the whole event.',
      ),
      fit: t('เหมาะกับทุกงาน แขกทุกวัย', 'Suits any event and guests of every age.'),
    },
    {
      title: t('เวิร์กช็อปน้ำสมุนไพร', 'Herbal drinks workshop'),
      text: t(
        'ให้แขกลองต้มและผสมน้ำตะไคร้ใบเตยหรือน้ำอัญชันด้วยตัวเอง ใช้เวลาประมาณ 45 นาที',
        'Guests brew and mix their own lemongrass and pandan or butterfly pea drink. It takes about 45 minutes.',
      ),
      fit: t('เหมาะกับงานบริษัทและกลุ่มไม่เกิน 40 คน', 'Suits company events and groups of up to 40.'),
    },
    ...(isAdult
      ? [
          {
            title: t('มุมสาโท', 'Sato corner'),
            text: t(
              'สำหรับงานที่ผู้ร่วมงานทุกคนอายุ 20 ปีขึ้นไป ทีมงานจะแจ้งเงื่อนไขตามกฎหมายและใบอนุญาตที่เกี่ยวข้องเป็นรายงาน',
              'Only for events where every guest is aged 20 or over. Our team will explain the legal conditions and the licences needed for each event.',
            ),
            fit: t('คุยรายละเอียดกับทีมงานก่อนยืนยัน', 'Talk the details through with our team before you confirm.'),
          },
        ]
      : []),
  ]

  return (
    <>
      <header className="page-head page-head--photo">
        <Photo slug="shared-meal" alt="" className="page-head__img" eager />
        <div className="wrap page-head__copy">
          <ol className="crumbs">
            <li>
              <Link to="/">{t('หน้าแรก', 'Home')}</Link>
            </li>
            <li aria-current="page">{t('จัดเลี้ยง', 'Catering')}</li>
          </ol>
          <h1>{t('งานเลี้ยงแบบอีสาน เครื่องดื่มเราไปตั้งให้', 'Isan-style gatherings, and we bring the drinks')}</h1>
          <p className="lede">
            {t(
              'บอกวัน จำนวนแขก และงบประมาณ ทีมงานจะส่งใบเสนอราคากลับภายใน 2 วันทำการ',
              'Tell us the date, the number of guests and your budget. We’ll send you a quote within 2 working days.',
            )}
          </p>
          <a href="#plan" className="btn btn--turmeric">
            {t('เล่างานของคุณให้เราฟัง', 'Tell us about your event')}
          </a>
        </div>
      </header>
      <KhitBand motifs={['heart', 'diamond', 'flower', 'diamond']} cell={4} />

      <section className="band" aria-labelledby="events">
        <div className="wrap">
          <div className="band__head">
            <h2 id="events">{t('งานแบบไหนก็จัดได้', 'Any kind of event')}</h2>
            <p>{t('ตั้งแต่งานบุญที่บ้านไปจนถึงงานเลี้ยงบริษัทในโรงแรม', 'From a merit-making ceremony at home to a company dinner in a hotel.')}</p>
          </div>
          <ul className="icon-list">
            {EVENTS.map((e) => (
              <li key={e.title.th}>
                <KhitMotif name={e.motif} size={32} color="var(--pink-ink)" />
                <h3>{pick(e.title)}</h3>
                <p>{pick(e.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--rice" aria-labelledby="packages">
        <div className="wrap">
          <div className="band__head">
            <h2 id="packages">{t('เลือกสิ่งที่อยากได้ในงาน', 'Choose what you’d like')}</h2>
            <p>
              {t(
                'ราคาขึ้นกับจำนวนแขก ระยะทาง และระยะเวลางาน ส่งรายละเอียดมาแล้วทีมงานจะคำนวณให้',
                'Prices depend on the number of guests, the distance and how long the event runs. Send us the details and we’ll work out the cost.',
              )}
            </p>
          </div>
          <ul className="packages">
            {packages.map((p) => (
              <li key={p.title} className="package">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="package__fit">{p.fit}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="how">
        <div className="wrap">
          <h2 id="how" className="related__title">
            {t('ขั้นตอน', 'How it works')}
          </h2>
          <ol className="steps">
            <li>
              <h3>{t('ส่งรายละเอียดงาน', 'Send us the details')}</h3>
              <p>
                {t(
                  'กรอกฟอร์มด้านล่าง หรือทักทาง LINE OA พร้อมวันที่และจำนวนแขก',
                  'Fill in the form below, or message us on LINE OA with the date and the number of guests.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('รับใบเสนอราคา', 'Get a quote')}</h3>
              <p>
                {t(
                  'ทีมงานติดต่อกลับภายใน 2 วันทำการ พร้อมตัวเลือกเครื่องดื่มและราคา',
                  'We’ll get back to you within 2 working days with drink options and prices.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('ยืนยันและชิมก่อนงาน', 'Confirm, with a tasting first')}</h3>
              <p>
                {t(
                  'งานตั้งแต่ 100 คนขึ้นไป นัดชิมเครื่องดื่มทุ่งหอมที่โรงหมักได้ก่อนยืนยัน',
                  'For events of 100 guests or more, you can book a Thung Hom tasting at the brewhouse before you confirm.',
                )}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section id="plan" className="band band--rice" aria-labelledby="plan-title">
        <div className="wrap form-wrap">
          <div className="form-panel">
            <h2 id="plan-title">{t('เล่างานของคุณให้เราฟัง', 'Tell us about your event')}</h2>
            <p>
              {t(
                'ช่องที่มีเครื่องหมาย * ต้องกรอก ข้อมูลที่เหลือช่วยให้ทีมงานเสนอราคาได้แม่นขึ้น',
                'Fields marked * are required. The rest help us give you a more accurate quote.',
              )}
            </p>
            <MockForm
              kind="catering"
              idPrefix="cat"
              purpose={t(
                'เพื่อติดต่อกลับและจัดทำใบเสนอราคางานจัดเลี้ยงที่คุณสอบถาม',
                'to contact you and prepare a quote for the catering you asked about',
              )}
              sendLabel={t('ส่งรายละเอียด รับใบเสนอราคา', 'Send details and get a quote')}
              doneTitle={t('ได้รับรายละเอียดงานแล้ว', 'We have your event details')}
              doneText={t('ทีมงานจะติดต่อกลับภายใน 2 วันทำการ', 'Our team will get back to you within 2 working days.')}
              rows={[
                [
                  { name: 'date', label: t('วันที่จัดงาน', 'Event date'), type: 'date', required: true },
                  { name: 'guests', label: t('จำนวนแขก', 'Number of guests'), type: 'number', required: true, inputMode: 'numeric' },
                ],
                [
                  {
                    name: 'type',
                    label: t('รูปแบบงาน', 'Type of event'),
                    type: 'select',
                    required: true,
                    options: t(
                      ['งานบุญหรืองานบวช', 'งานแต่ง', 'งานเลี้ยงบริษัท', 'วันเกิดหรืองานสังสรรค์', 'เปิดตัวหรืออีเวนต์', 'อื่น ๆ'],
                      ['Merit-making or ordination', 'Wedding', 'Company event', 'Birthday or party', 'Launch or event', 'Other'],
                    ),
                  },
                  {
                    name: 'place',
                    label: t('จังหวัดและสถานที่', 'Province and venue'),
                    required: true,
                    hint: t('เช่น ขอนแก่น หอประชุมของบริษัท', 'For example: Khon Kaen, our company hall'),
                  },
                ],
                [
                  {
                    name: 'budget',
                    label: t('งบประมาณโดยประมาณ', 'Rough budget'),
                    type: 'select',
                    options: t(
                      ['ไม่เกิน 10,000 บาท', '10,000–30,000 บาท', '30,000–80,000 บาท', 'มากกว่า 80,000 บาท', 'ยังไม่แน่ใจ'],
                      ['Up to 10,000 baht', '10,000–30,000 baht', '30,000–80,000 baht', 'Over 80,000 baht', 'Not sure yet'],
                    ),
                  },
                  {
                    name: 'want',
                    label: t('สนใจ', 'Interested in'),
                    type: 'select',
                    options: [
                      ...t(['บาร์ทุ่งหอม', 'เวิร์กช็อปน้ำสมุนไพร', 'ทั้งสองอย่าง'], ['Thung Hom bar', 'Herbal drinks workshop', 'Both']),
                      ...(isAdult ? [t('มุมสาโท (ผู้ร่วมงานอายุ 20 ปีขึ้นไป)', 'Sato corner (all guests aged 20 or over)')] : []),
                    ],
                  },
                ],
                [
                  { name: 'name', label: t('ชื่อผู้ติดต่อ', 'Contact name'), required: true, autoComplete: 'name' },
                  { name: 'org', label: t('บริษัทหรือชื่องาน', 'Company or event name'), autoComplete: 'organization' },
                ],
                [
                  { name: 'phone', label: t('เบอร์โทร', 'Phone number'), type: 'tel', required: true, autoComplete: 'tel', inputMode: 'tel' },
                  { name: 'line', label: 'LINE ID' },
                  { name: 'email', label: t('อีเมล', 'Email'), type: 'email', required: true, autoComplete: 'email' },
                ],
                [{ name: 'more', label: t('รายละเอียดเพิ่มเติม', 'Anything else we should know'), type: 'textarea' }],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="faq">
        <div className="wrap">
          <h2 id="faq" className="related__title">
            {t('คำถามที่พบบ่อย', 'Common questions')}
          </h2>
          <div className="faq">
            <details>
              <summary>{t('ต้องจองล่วงหน้านานแค่ไหน', 'How far ahead do we need to book?')}</summary>
              <p>
                {t(
                  'อย่างน้อย 14 วันสำหรับงานไม่เกิน 100 คน และ 30 วันสำหรับงานที่ใหญ่กว่านั้น ช่วงเดือนพฤศจิกายนถึงมกราคมคิวเต็มเร็ว',
                  'At least 14 days for up to 100 guests, and 30 days for anything larger. November to January books up quickly.',
                )}
              </p>
            </details>
            <details>
              <summary>{t('ไปจัดนอกจังหวัดขอนแก่นได้ไหม', 'Can you come to events outside Khon Kaen?')}</summary>
              <p>
                {t(
                  'ได้ ทั่วภาคอีสานและกรุงเทพฯ ค่าเดินทางและที่พักทีมงานคิดตามระยะทางและจะแยกไว้ในใบเสนอราคา',
                  'Yes, anywhere in Isan and in Bangkok. Travel and accommodation for our team are charged by distance and shown separately in the quote.',
                )}
              </p>
            </details>
            <details>
              <summary>{t('มีอาหารด้วยไหม', 'Do you provide food?')}</summary>
              <p>
                {t(
                  'เราทำเฉพาะเครื่องดื่ม แต่แนะนำร้านอาหารอีสานที่เคยทำงานด้วยกันให้ได้ในแต่ละจังหวัด',
                  'We only do drinks, but we can recommend Isan restaurants we have worked with in each province.',
                )}
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  )
}
