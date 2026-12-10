import { wedding } from '../config'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'
import { Divider, EventIcon } from './Ornaments'
import { Reveal } from './Reveal'
import { Bouquet, Garland } from './Florals'

export function Events() {
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`
  return (
    <section className="section events" id="events">
      <Garland className="garland-top" />
      <Bouquet corner="tr" size={210} style={{ top: 30 }} className="b-soft" />
      <Bouquet corner="bl" size={220} className="b-soft" />
      <Reveal>
        <p className="eyebrow">Save the date</p>
        <h2 className="section-title">Wedding Celebrations</h2>
        <Divider />
      </Reveal>
      <div className="events-grid">
        {wedding.events.map((e, i) => {
          const d = new Date(e.start)
          return (
            <Reveal as="article" key={e.title} className="event-card" delay={i * 120}>
              <div className="event-icon">
                <EventIcon kind={e.icon} />
              </div>
              <h3>{e.title}</h3>
              <p className="event-sub">{e.subtitle}</p>
              <div className="event-date">
                <span className="event-day">{d.toLocaleDateString('en-GB', { weekday: 'long' })}</span>
                <span className="event-num">{d.getDate()}</span>
                <span className="event-month">{d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
              </div>
              <p className="event-time">{e.timeLabel}</p>
              <p className="event-venue">{e.venue}</p>
              <p className="event-address">{e.address}</p>
              {e.dressCode && (
                <p className="event-dress">
                  Dress code · <span>{e.dressCode}</span>
                </p>
              )}
              <div className="event-actions">
                <a className="btn" href={e.mapUrl} target="_blank" rel="noreferrer">
                  Directions
                </a>
                <a className="btn btn-ghost" href={googleCalendarUrl(e, couple)} target="_blank" rel="noreferrer">
                  Google Calendar
                </a>
                <button className="btn btn-ghost" onClick={() => downloadIcs(e, couple)}>
                  .ics
                </button>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
