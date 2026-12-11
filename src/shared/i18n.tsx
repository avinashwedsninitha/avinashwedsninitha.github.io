import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Wedding } from './wedding'

export type Lang = 'en' | 'te'

/** Words on the page that are not part of the wedding details. */
const ui = {
  en: {
    locale: 'en-GB',
    introTop: 'In the name of the Father, the Son & the Holy Spirit',
    introDate: '13 · January · 2027',
    introHint: 'Tap to open your invitation',
    sealHint: 'Tap the seal to open',
    beginHint: 'Tap to begin',
    withMusic: 'with music',
    heroEyebrow: 'Together with their families',
    heroInvite: 'request the honour of your presence at their Holy Matrimony',
    scrollDown: 'Scroll down',
    cdEyebrow: 'Counting the days',
    cdTitle: 'Until we say “I do”',
    cdDone: 'Today, two become one. Praise the Lord!',
    units: ['Days', 'Hours', 'Minutes', 'Seconds'],
    coupleEyebrow: 'Two hearts, one faith',
    coupleTitle: 'The Bride & Groom',
    storyEyebrow: 'By His grace',
    storyTitle: 'Our Story',
    eventsEyebrow: 'Save the date',
    eventsTitle: 'Wedding Celebrations',
    solemnizedBy: 'To be solemnized by',
    dressCode: 'Dress code',
    directions: 'Directions',
    addToCalendar: 'Add to calendar',
    galleryEyebrow: 'Moments',
    galleryTitle: 'Captured with Love',
    photo: 'Photo',
    rsvpEyebrow: 'Kindly respond',
    rsvpTitle: 'Bless us with your presence',
    whatsapp: 'Send wishes on WhatsApp',
    call: 'Call',
    venue: 'Venue',
    withLove: 'With love',
    blessingsEyebrow: 'With gratitude',
    blessingsTitle: 'Blessings & Wishes',
    clergy: 'Clergy',
    compliments: 'With best compliments from',
    playMusic: 'Turn music on',
    pauseMusic: 'Mute music',
  },
  te: {
    locale: 'te-IN',
    introTop: 'తండ్రి, కుమార, పరిశుద్ధాత్మ నామమున',
    introDate: '13 · జనవరి · 2027',
    introHint: 'ఆహ్వాన పత్రికను తెరవడానికి తాకండి',
    sealHint: 'తెరవడానికి ముద్రను తాకండి',
    beginHint: 'ప్రారంభించడానికి తాకండి',
    withMusic: 'సంగీతంతో',
    heroEyebrow: 'ఇరు కుటుంబాల ఆశీస్సులతో',
    heroInvite: 'వారి పరిశుద్ధ వివాహ మహోత్సవానికి మీకు సాదర ఆహ్వానం',
    scrollDown: 'కిందకు స్క్రోల్ చేయండి',
    cdEyebrow: 'రోజులు లెక్కిస్తూ',
    cdTitle: 'శుభ ఘడియ వరకు',
    cdDone: 'నేడు ఇద్దరు ఏకమవుతున్నారు. ప్రభువుకు స్తోత్రం!',
    units: ['రోజులు', 'గంటలు', 'నిమిషాలు', 'సెకన్లు'],
    coupleEyebrow: 'రెండు హృదయాలు, ఒకే విశ్వాసం',
    coupleTitle: 'వధూవరులు',
    storyEyebrow: 'ఆయన కృపచేత',
    storyTitle: 'మా కథ',
    eventsEyebrow: 'తేదీని గుర్తుంచుకోండి',
    eventsTitle: 'వివాహ వేడుకలు',
    solemnizedBy: 'వివాహాన్ని జరిపించువారు',
    dressCode: 'వస్త్రధారణ',
    directions: 'దారి చూపు',
    addToCalendar: 'క్యాలెండర్‌లో చేర్చండి',
    galleryEyebrow: 'మధుర క్షణాలు',
    galleryTitle: 'ప్రేమతో పదిలపరచినవి',
    photo: 'ఫోటో',
    rsvpEyebrow: 'దయచేసి స్పందించండి',
    rsvpTitle: 'మీ రాకతో మమ్మల్ని ఆశీర్వదించండి',
    whatsapp: 'వాట్సాప్‌లో శుభాకాంక్షలు పంపండి',
    call: 'ఫోన్ చేయండి',
    venue: 'వేదిక',
    withLove: 'ప్రేమతో',
    blessingsEyebrow: 'కృతజ్ఞతలతో',
    blessingsTitle: 'ఆశీస్సులు & శుభాకాంక్షలు',
    clergy: 'దైవ సేవకులు',
    compliments: 'శుభాకాంక్షలతో',
    playMusic: 'సంగీతం ఆన్ చేయండి',
    pauseMusic: 'సంగీతం ఆపండి',
  },
}

export type Ui = (typeof ui)['en']

type Ctx = { lang: Lang; setLang: (l: Lang) => void; w: Wedding; t: Ui }
const I18n = createContext<Ctx | null>(null)

const KEY = 'invitation-lang'

/** English by default; ?lang=te in the link or the guest's last choice switches it. */
function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'te' || q === 'en') return q
  try {
    return localStorage.getItem(KEY) === 'te' ? 'te' : 'en'
  } catch {
    return 'en'
  }
}

export function I18nProvider({ en, te, children }: { en: Wedding; te: Wedding; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* private mode */
    }
  }
  const value: Ctx = { lang, setLang, w: lang === 'te' ? te : en, t: ui[lang] as Ui }
  return <I18n.Provider value={value}>{children}</I18n.Provider>
}

export function useI18n() {
  const c = useContext(I18n)
  if (!c) throw new Error('useI18n outside I18nProvider')
  return c
}

/** Small EN / తెలుగు switch, top right. */
/** Slips away while the guest scrolls down; comes back on scrolling up or at the top. */
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 8) return
      setHidden(y > 80 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return hidden
}

export function LangToggle() {
  const { lang, setLang } = useI18n()
  const hidden = useHideOnScroll()
  return (
    <div className={`lang-toggle ${hidden ? 'is-hidden' : ''}`} role="group" aria-label="Language / భాష">
      <button className={lang === 'en' ? 'is-on' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        English
      </button>
      <button className={lang === 'te' ? 'is-on' : ''} aria-pressed={lang === 'te'} onClick={() => setLang('te')} lang="te">
        తెలుగు
      </button>
    </div>
  )
}
