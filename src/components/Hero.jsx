import { useEffect, useState } from 'react';
import { RESTAURANT } from '../data/restaurant.js';
import { getKolkataTimeStatus } from '../utils/hours.js';

export default function Hero() {
  const [status, setStatus] = useState(() => getKolkataTimeStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getKolkataTimeStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const { hero, phone, maps } = RESTAURANT;

  return (
    <section id="top" className="hero">
      <div className="hero-media">
        <img
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          fetchPriority="high"
          decoding="async"
          className="hero-img"
        />
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="container hero-content">
        <div className="hero-inner fade-up">
          <div className="hero-meta-row">
            <p className="eyebrow">{hero.eyebrow}</p>
            <span className="status-chip" aria-live="polite">
              {status.label}
            </span>
          </div>

          <h1 className="hero-title">{hero.headline}</h1>
          <p className="hero-tagline">{hero.tagline}</p>

          <div className="hero-actions">
            <a href={phone.href} className="btn btn-primary">
              Call to Reserve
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
      </div>
    </section>
  );
}
