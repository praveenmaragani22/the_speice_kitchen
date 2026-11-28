import { RESTAURANT } from '../data/restaurant.js';

export default function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <a href={RESTAURANT.phone.href} className="mobile-sticky-btn mobile-sticky-btn--call">
        Call
      </a>
      <a
        href={RESTAURANT.maps.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-sticky-btn mobile-sticky-btn--directions"
      >
        Directions
      </a>
    </div>
  );
}
