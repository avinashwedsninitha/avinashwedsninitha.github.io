/**
 * Everything on the invitation comes from this file, for all three designs
 * and both languages. Photo paths are relative to the site root; each design
 * adds its own prefix with withAssets().
 * Edit the text here; drop photos into /public/images with the names below.
 * Anything in [square brackets] is a placeholder still to be filled in.
 */

export type Person = {
  name: string
  /** Latin initial for the monograms (kept the same in both languages). */
  initial: string
  fullName: string
  parents: string
  role: string
}

export type WeddingEvent = {
  title: string
  subtitle: string
  /** ISO local date-time, e.g. 2027-01-13T10:30 */
  start: string
  end: string
  timeLabel: string
  venue: string
  address: string
  mapUrl: string
  dressCode?: string
  /** Who conducts the service. */
  officiants?: { name: string; title: string }[]
  icon: 'church' | 'rings' | 'glass'
}

export const wedding = {
  groom: {
    name: 'Avinash',
    initial: 'A',
    fullName: 'Avinash Danam',
    parents: 'Son of Rev. Dr. Dattala Jesudanam & Mrs. Soniya Govada',
    role: 'The Groom',
  } satisfies Person,

  bride: {
    name: 'Ninitha',
    initial: 'N',
    fullName: 'Ninitha Mrunalini',
    parents: 'Only daughter of Late Sri Rambala Narendhra & Late Smt. Swaroopa',
    role: 'The Bride',
  } satisfies Person,

  /** Main moment the countdown runs to (local time of the venue). */
  date: '2027-01-13T10:30:00+05:30',
  dateLabel: 'Wednesday, 13th January 2027',
  cityLabel: 'Lutheran Church, Vanasthalipuram, Hyderabad',

  /** Full-screen first photo: portrait for phones, landscape for wide screens. */
  heroArt: 'images/hero-art.webp',
  /** Cut-outs and illustrations with transparent backgrounds. */
  coupleCutout: 'images/ghibli-garland.webp',
  closingCutout: 'images/ghibli-festive.webp',
  countdownCutout: 'images/ghibli-couple.webp',
  storyCutout: 'images/couple-rings.webp',

  hashtag: '#AvinashWedsNinitha',

  verse: {
    text: 'And both Jesus was called, and his disciples, to the marriage.',
    ref: 'John 2:2',
  },
  secondVerse: {
    text: 'Therefore what God hath joined together, let not man put asunder.',
    ref: 'Mark 10:9',
  },

  invitationLine:
    'Rev. Dr. Dattala Jesudanam & Mrs. Soniya Govada request your presence to witness the beginning of the wedding journey of their son',

  events: [
    {
      title: 'Holy Matrimony',
      subtitle: 'The wedding service',
      start: '2027-01-13T10:30',
      end: '2027-01-13T12:30',
      timeLabel: '10:30 AM',
      venue: 'Lutheran Church',
      address: 'Vanasthalipuram, SKD Nagar, Hyderabad 500070',
      mapUrl: 'https://maps.google.com/?q=Lutheran+Church+SKD+Nagar+Vanasthalipuram+Hyderabad',
      dressCode: 'Formal / Traditional',
      officiants: [
        { name: 'Most Rt. Rev. Dr. Chukka Victor Moses', title: 'Former Moderator Bishop, AELC' },
        { name: 'Most Rt. Rev. Dr. Dyvasirvadam Govada', title: 'Former Moderator Bishop, CSI' },
      ],
      icon: 'church',
    },
    {
      title: 'Wedding Lunch',
      subtitle: 'Fellowship & blessings',
      start: '2027-01-13T12:30',
      end: '2027-01-13T15:00',
      timeLabel: 'Following the service',
      venue: 'Lutheran Church',
      address: 'Vanasthalipuram, SKD Nagar, Hyderabad 500070',
      mapUrl: 'https://maps.google.com/?q=Lutheran+Church+SKD+Nagar+Vanasthalipuram+Hyderabad',
      icon: 'glass',
    },
  ] as WeddingEvent[],

  /** Short "our story" moments. Empty the list to hide the section. */
  story: [
    { year: '[Year]', title: 'The day we met', text: '[A line or two about how you met.]' },
    { year: '[Year]', title: 'The question', text: '[A line or two about the proposal.]' },
    { year: '2027', title: 'Forever begins', text: 'Before God, family and friends, we say “I do”.' },
  ],

  /** Gallery photos in /public/images. Missing ones are skipped automatically. */
  gallery: [
    'images/gallery-1.webp',
    'images/gallery-2.webp',
    'images/gallery-3.webp',
    'images/gallery-4.webp',
    'images/gallery-5.webp',
    'images/gallery-6.webp',
    'images/gallery-7.webp',
    'images/gallery-8.webp',
  ],

  rsvp: {
    /** WhatsApp number with country code, digits only, e.g. 919876543210. Leave '' to hide. */
    whatsapp: '919849179332',
    phones: [
      { label: '98491 79332', number: '+919849179332' },
      { label: '99592 63454', number: '+919959263454' },
    ] as { label: string; number: string }[],
    message: 'Hi! We received the invitation for Avinash & Ninitha’s wedding. We will be there to bless the couple 🙏',
  },

  /** Background music in /public/music. Leave '' for none. */
  /** Optional recording in /public/music. Leave '' to play the built-in bells and organ. */
  music: '',

  closing: 'Your presence and prayers are the greatest gift to us.',
  hosts: 'Rev. Dr. Dattala Jesudanam & Smt. Govada Soniya',

  /** Clergy and well-wishers printed on the card. Empty a list to hide it. */
  clergy: [
    'Rev. Dr. Ch. Joshi Anand Prakash',
    'Rev. Dr. Kali Chaitanya Kumar',
    'Rt. Rev. D. Chakradhar Rao',
    'Rev. I. Sudhakar',
    'Rev. Dr. M. Prabhudas',
    'Rev. Dr. D.D.V. Prasad Raju',
    'Rev. P. Devasahayam',
    'Rev. Dr. D. Vijay Kumar',
    'Rev. K. Sunder Bushan',
    'Rev. Sekhar Babu',
    'Rev. M. John Wesly',
    'Rev. M. Prasanth Babu',
    'Rev. J. Emmanuel',
  ],
  compliments: [
    'Smt. Dattala Sarojini Asirvadam',
    'Sade Ratna Raju',
    'Dr. Sade Vara Prasad',
    'Smt. Bejjam Jhansi',
    'Smt. Manchala Hemalatha Prabhu Das',
    'Sri & Smt. Palaparthi Joel Blessy',
    'Govada Brothers & Sisters, Near & Dear',
  ],
}


export type Wedding = typeof wedding

/** The same invitation in Telugu. Photos, dates, links and numbers are shared. */
export const weddingTe: Wedding = {
  ...wedding,
  groom: {
    name: 'అవినాష్',
    initial: 'A',
    fullName: 'అవినాష్ దానం',
    parents: 'రెవ. డా. దత్తల యేసుదానం & శ్రీమతి సోనియా గోవాడ గార్ల కుమారుడు',
    role: 'వరుడు',
  },
  bride: {
    name: 'నినిత',
    initial: 'N',
    fullName: 'నినిత మృణాళిని',
    parents: 'కీ.శే. శ్రీ రంబాల నరేంద్ర & కీ.శే. శ్రీమతి స్వరూప గార్ల ఏకైక కుమార్తె',
    role: 'వధువు',
  },
  dateLabel: 'బుధవారం, 13 జనవరి 2027',
  cityLabel: 'లూథరన్ చర్చి, వనస్థలిపురం, హైదరాబాద్',
  verse: {
    text: 'యేసును ఆయన శిష్యులును ఆ వివాహమునకు పిలువబడిరి.',
    ref: 'యోహాను 2:2',
  },
  secondVerse: {
    text: 'కాబట్టి దేవుడు జతపరచినవారిని మనుష్యుడు వేరుపరచకూడదు.',
    ref: 'మార్కు 10:9',
  },
  invitationLine: 'రెవ. డా. దత్తల యేసుదానం & శ్రీమతి సోనియా గోవాడ తమ కుమారుని వివాహ ప్రయాణ ఆరంభానికి సాక్షులుగా మిమ్మల్ని ఆహ్వానిస్తున్నారు',
  events: [
    {
      ...wedding.events[0],
      title: 'పరిశుద్ధ వివాహము',
      subtitle: 'వివాహ ఆరాధన',
      timeLabel: 'ఉదయం 10:30 గంటలకు',
      venue: 'లూథరన్ చర్చి',
      address: 'ఎస్.కె.డి. నగర్, వనస్థలిపురం, హైదరాబాద్ 500070',
      dressCode: 'సంప్రదాయ / ఫార్మల్',
      officiants: [
        { name: 'మోస్ట్ రైట్ రెవ. డా. చుక్కా విక్టర్ మోసెస్', title: 'మాజీ మోడరేటర్ బిషప్, AELC' },
        { name: 'మోస్ట్ రైట్ రెవ. డా. దైవాశీర్వాదం గోవాడ', title: 'మాజీ మోడరేటర్ బిషప్, CSI' },
      ],
    },
    {
      ...wedding.events[1],
      title: 'విందు భోజనం',
      subtitle: 'సహవాసం & ఆశీర్వాదాలు',
      timeLabel: 'ఆరాధన అనంతరం',
      venue: 'లూథరన్ చర్చి',
      address: 'ఎస్.కె.డి. నగర్, వనస్థలిపురం, హైదరాబాద్ 500070',
    },
  ],
  story: [
    { year: '[Year]', title: 'మేము కలిసిన రోజు', text: '[మీరు ఎలా కలిశారో ఒకటి రెండు వాక్యాలు.]' },
    { year: '[Year]', title: 'పెళ్ళి ప్రస్తావన', text: '[ప్రపోజల్ గురించి ఒకటి రెండు వాక్యాలు.]' },
    { year: '2027', title: 'జీవితకాల ప్రయాణం ఆరంభం', text: 'దేవుని సన్నిధిలో, కుటుంబ సభ్యులు మరియు మిత్రుల సమక్షంలో మేము ఒక్కటవుతున్నాము.' },
  ],
  rsvp: {
    ...wedding.rsvp,
    message: 'నమస్కారం! అవినాష్ & నినితల వివాహ ఆహ్వానం అందింది. నూతన వధూవరులను ఆశీర్వదించడానికి మేము తప్పక వస్తాము 🙏',
  },
  closing: 'మీ రాక మరియు ప్రార్థనలే మాకు గొప్ప బహుమానం.',
  hosts: 'రెవ. డా. దత్తల యేసుదానం & శ్రీమతి గోవాడ సోనియా',
  clergy: [
    'రెవ. డా. సిహెచ్. జోషి ఆనంద్ ప్రకాష్',
    'రెవ. డా. కాళి చైతన్య కుమార్',
    'రైట్ రెవ. డి. చక్రధర్ రావు',
    'రెవ. ఐ. సుధాకర్',
    'రెవ. డా. ఎం. ప్రభుదాస్',
    'రెవ. డా. డి.డి.వి. ప్రసాద్ రాజు',
    'రెవ. పి. దేవసహాయం',
    'రెవ. డా. డి. విజయ్ కుమార్',
    'రెవ. కె. సుందర్ భూషణ్',
    'రెవ. శేఖర్ బాబు',
    'రెవ. ఎం. జాన్ వెస్లీ',
    'రెవ. ఎం. ప్రశాంత్ బాబు',
    'రెవ. జె. ఇమ్మానుయేల్',
  ],
  compliments: [
    'శ్రీమతి దత్తల సరోజిని ఆశీర్వాదం',
    'సాదే రత్న రాజు',
    'డా. సాదే వర ప్రసాద్',
    'శ్రీమతి బెజ్జం ఝాన్సీ',
    'శ్రీమతి మంచాల హేమలత ప్రభుదాస్',
    'శ్రీ & శ్రీమతి పాలపర్తి జోయెల్ బ్లెస్సీ',
    'గోవాడ సోదరులు & సోదరీమణులు, ఆత్మీయులు',
  ],
}

/** Points photo and music paths at the site root from a page in a sub-folder (e.g. '../'). */
export function withAssets(w: Wedding, prefix: string): Wedding {
  if (!prefix) return w
  const fix = (p: string) => (p ? prefix + p : p)
  return {
    ...w,
    heroArt: fix(w.heroArt),
    coupleCutout: fix(w.coupleCutout),
    closingCutout: fix(w.closingCutout),
    countdownCutout: fix(w.countdownCutout),
    storyCutout: fix(w.storyCutout),
    gallery: w.gallery.map(fix),
    music: fix(w.music),
  }
}
