import { downloadIcs, googleCalendarUrl } from '../lib/calendar'
import { useI18n } from '../i18n'
import { Divider, EventIcon } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet, Garland } from './Florals'

/** One card for the whole day: date, order of the day, venue and who solemnizes it. */
export function Events() {
  const { w: wedding, t } = useI18n()
  const main = wedding.events[0]
  const last = wedding.events[wedding.events.length - 1]
  // the calendar entry covers the service and the lunch after it
  const whole = { ...main, end: last.end }
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`
  const d = new Date(main.start)
  return (
    <section className="section events" id="events">
      <Garland className="garland-top" />
      <Bouquet corner="tr" size={210} style={{ top: 30 }} className="b-soft" />
      <Bouquet corner="bl" size={220} className="b-soft" />
      <Reveal>
        <p className="eyebrow">{t.eventsEyebrow}</p>
        <h2 className="section-title">{t.eventsTitle}</h2>
        <Divider />
      </Reveal>
      <Reveal as="article" className="day-card">
        <div className="day-arch">
          <span className="event-icon">
            <EventIcon kind="church" />
          </span>
        </div>

        <div className="day-date">
          <span>{d.toLocaleDateString(t.locale, { weekday: 'long' })}</span>
          <b>{d.getDate()}</b>
          <span>{d.toLocaleDateString(t.locale, { month: 'long', year: 'numeric' })}</span>
        </div>

        <ol className="day-order">
          {wedding.events.map((e, i) => (
            <li key={i}>
              <span className="day-time">{e.timeLabel}</span>
              <h3>{e.title}</h3>
              <p>{e.subtitle}</p>
            </li>
          ))}
        </ol>

        <div className="day-block">
          <p className="day-label">{t.venue}</p>
          <p className="day-venue">{main.venue}</p>
          <p className="day-address">{main.address}</p>
        </div>

        {main.officiants && (
          <div className="day-block">
            <p className="day-label">{t.solemnizedBy}</p>
            <div className="day-officiants">
              {main.officiants.map((o) => (
                <div key={o.name} className="day-officiant">
                  <p>{o.name}</p>
                  <span>{o.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {main.dressCode && (
          <p className="day-dress">
            {t.dressCode} · {main.dressCode}
          </p>
        )}

        <div className="event-actions">
          <a className="btn" href={main.mapUrl} target="_blank" rel="noreferrer">
            {t.directions}
          </a>
          <a className="btn btn-ghost" href={googleCalendarUrl(whole, couple)} target="_blank" rel="noreferrer">
            {t.addToCalendar}
          </a>
          <button className="btn btn-ghost" onClick={() => downloadIcs(whole, couple)}>
            .ics
          </button>
        </div>
      </Reveal>
    </section>
  )
}
