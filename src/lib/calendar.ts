import type { WeddingEvent } from '../shared/wedding'

/** 2027-02-14T10:30 -> 20270214T103000 (floating local time). */
const stamp = (iso: string) => iso.replace(/[-:]/g, '').slice(0, 13).padEnd(15, '0')

export function googleCalendarUrl(e: WeddingEvent, couple: string) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${e.title} · ${couple}`,
    dates: `${stamp(e.start)}/${stamp(e.end)}`,
    details: `${e.subtitle}. We would love to have you with us.`,
    location: `${e.venue}, ${e.address}`,
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

export function downloadIcs(e: WeddingEvent, couple: string) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(e.start)}-${e.title.replace(/\W/g, '')}@invitation`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(e.end)}`,
    `SUMMARY:${e.title} · ${couple}`,
    `LOCATION:${e.venue}\\, ${e.address.replace(/,/g, '\\,')}`,
    `DESCRIPTION:${e.subtitle}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${e.title.toLowerCase().replace(/\s+/g, '-')}.ics`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
