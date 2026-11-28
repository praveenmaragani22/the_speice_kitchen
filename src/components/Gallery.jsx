import { useState } from 'react';
import { RESTAURANT } from '../data/restaurant.js';
import Lightbox from './Lightbox.jsx';
import { CopperDivider } from './SpiceIllustrations.jsx';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const photos = RESTAURANT.gallery;

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <CopperDivider variant="cinnamon" />

        <div className="gallery-header">
          <div>
            <p className="eyebrow">Table &amp; Room</p>
            <h2 id="gallery-heading" className="section-heading">
              Inside The Spice Kitchen
            </h2>
          </div>
          <p className="gallery-note">Select any photograph to view full size.</p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={`gallery-tile gallery-tile--${index + 1}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photograph: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="gallery-img"
                style={{ objectPosition: photo.objectPosition }}
              />
              <span className="gallery-tile-caption">{photo.caption}</span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={(next) => setActiveIndex(next)}
      />
    </section>
  );
}
