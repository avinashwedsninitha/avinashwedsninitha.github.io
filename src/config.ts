/**
 * Everything on the invitation comes from this file.
 * Edit the text here; drop photos into /public/images with the names below.
 * Anything in [square brackets] is a placeholder still to be filled in.
 */

export type Person = {
  name: string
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
  icon: 'church' | 'rings' | 'glass'
}

export const wedding = {
  groom: {
    name: 'Avinash',
    fullName: 'Avinash [Surname]',
    parents: 'Son of Mr. [Father’s Name] & Mrs. [Mother’s Name]',
    role: 'The Groom',
  } satisfies Person,

  bride: {
    name: 'Ninitha',
    fullName: 'Ninitha [Surname]',
    parents: 'Daughter of Mr. [Father’s Name] & Mrs. [Mother’s Name]',
    role: 'The Bride',
  } satisfies Person,

  /** Main moment the countdown runs to (local time of the venue). */
  date: '2027-01-13T10:30:00+05:30',
  dateLabel: 'Wednesday, 13th January 2027',
  cityLabel: 'Vanasthalipuram, Hyderabad',

  /** Full-screen first photo: portrait for phones, landscape for wide screens. */
  heroPhotos: {
    portrait: 'images/hero-portrait.webp',
    landscape: 'images/hero-landscape.webp',
  },
  /** Cut-outs and illustrations with transparent backgrounds. */
  coupleCutout: 'images/ghibli-garland.webp',
  closingCutout: 'images/ghibli-festive.webp',
  countdownCutout: 'images/ghibli-couple.webp',
  storyCutout: 'images/couple-rings.webp',

  hashtag: '#AvinashWedsNinitha',

  verse: {
    text: 'Therefore what God hath joined together, let not man put asunder.',
    ref: 'Mark 10:9',
  },
  secondVerse: {
    text: 'And now abideth faith, hope, charity, these three; but the greatest of these is charity.',
    ref: '1 Corinthians 13:13',
  },

  invitationLine:
    'With hearts full of gratitude to the Lord, we joyfully invite you to witness and bless the Holy Matrimony of',

  events: [
    {
      title: 'Holy Matrimony',
      subtitle: 'The wedding service',
      start: '2027-01-13T10:30',
      end: '2027-01-13T12:30',
      timeLabel: '10:30 AM',
      venue: '[Church Name]',
      address: '[Street], Vanasthalipuram, Hyderabad',
      mapUrl: 'https://maps.google.com/?q=[Church+Name+Vanasthalipuram+Hyderabad]',
      dressCode: 'Formal / Traditional',
      icon: 'church',
    },
    {
      title: 'Wedding Lunch',
      subtitle: 'Fellowship & blessings',
      start: '2027-01-13T12:45',
      end: '2027-01-13T15:00',
      timeLabel: '12:45 PM onwards',
      venue: '[Hall Name]',
      address: '[Street], Vanasthalipuram, Hyderabad',
      mapUrl: 'https://maps.google.com/?q=[Hall+Name+Vanasthalipuram+Hyderabad]',
      icon: 'glass',
    },
    {
      title: 'Reception',
      subtitle: 'An evening of celebration',
      start: '2027-01-13T18:30',
      end: '2027-01-13T22:00',
      timeLabel: '6:30 PM onwards',
      venue: '[Reception Venue]',
      address: '[Street], Vanasthalipuram, Hyderabad',
      mapUrl: 'https://maps.google.com/?q=[Reception+Venue+Vanasthalipuram+Hyderabad]',
      dressCode: 'Festive',
      icon: 'rings',
    },
  ] satisfies WeddingEvent[],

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
    whatsapp: '',
    phones: [] as { label: string; number: string }[],
    message: 'Hi! We received the invitation for Avinash & Ninitha’s wedding. We will be there to bless the couple 🙏',
  },

  /** Background music in /public/music. Leave '' for none. */
  music: 'music/wedding.mp3',

  closing: 'Your presence and prayers are the greatest gift to us.',
  hosts: 'With love, the [Surname] & [Surname] families',
}

export type Wedding = typeof wedding
