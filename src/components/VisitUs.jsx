import { RESTAURANT } from '../data/restaurant.js';
import { getKolkataTimeStatus } from '../utils/hours.js';
import { CopperDivider } from './SpiceIllustrations.jsx';

export default function VisitUs() {
  const { address, phone, hours, maps } = RESTAURANT;
  const { todayName } = getKolkataTimeStatus();

  return (
    <section id="visit" className="section visit-section" aria-labelledby="visit-heading">
      <div className="container">
        <CopperDivider variant="cardamom" />

        <div className="visit-grid">
          <div className="visit-details">
            <p className="eyebrow">Visit Us</p>
            <h2 id="visit-heading" className="section-heading">
              KPHB, Kukatpally
            </h2>

            <div className="visit-address-block">
              <p className="visit-floor-note">{address.floorNote}</p>
              <address className="visit-address">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.cityStatePin}
              </address>
            </div>

            <div className="visit-hours-block">
              <h3 className="visit-subheading">Opening Hours</h3>
              <ul className="hours-list">
                {hours.weekly.map((entry) => {
                  const isToday = entry.day === todayName;
                  return (
                    <li
                      key={entry.day}
                      className={`hours-row${isToday ? ' hours-row--today' : ''}`}
                      aria-current={isToday ? 'date' : undefined}
                    >
                      <span className="hours-day">
                        {entry.day}
                        {isToday ? <span className="hours-today-tag">Today</span> : null}
                      </span>
                      <span className="hours-time">{entry.hours}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="visit-actions">
              <a href={phone.href} className="btn btn-primary">
                Call {phone.display}
              </a>
              <a
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Get Directions
              </a>
            </div>
          </div>

          <div className="visit-map-wrap">
            <iframe
              title="Map showing The Spice Kitchen By TSK in KPHB, Hyderabad"
              src={maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="visit-map-iframe"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
