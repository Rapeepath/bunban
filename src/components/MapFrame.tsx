import { MapPin } from 'lucide-react'
import { useConsent } from '../lib/consent'
import { useLang } from '../lib/i18n'

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

/** Google Maps loads only after the visitor allows external content; until then, a button to allow it */
export function MapFrame({ query, name }: { query: string; name: string }) {
  const { choices, openSettings } = useConsent()
  const { t, lang } = useLang()
  if (choices?.external) {
    return (
      <iframe
        className="map"
        title={t(`แผนที่${name}`, `Map: ${name}`)}
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=${lang}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }
  return (
    <div className="map map--off">
      <MapPin aria-hidden="true" />
      <p>{t('แผนที่จาก Google Maps จะแสดงเมื่อคุณอนุญาตเนื้อหาจากภายนอกในการตั้งค่าคุกกี้', 'The Google map appears once you allow external content in the cookie settings.')}</p>
      <div className="btn-row">
        <button type="button" className="btn btn--primary btn--small" onClick={openSettings}>
          {t('ตั้งค่าคุกกี้', 'Cookie settings')}
        </button>
        <a className="btn btn--ghost btn--small" href={mapsUrl(query)} target="_blank" rel="noopener noreferrer">
          {t('เปิดใน Google Maps', 'Open in Google Maps')}
          <span className="sr-only"> {t('(เปิดหน้าต่างใหม่)', '(opens in a new window)')}</span>
        </a>
      </div>
    </div>
  )
}
