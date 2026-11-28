import { RESTAURANT } from '../data/restaurant.js';
import {
  CinnamonStickSvg,
  CopperDivider,
  DietaryMark,
  DriedChilliSvg,
} from './SpiceIllustrations.jsx';

function MenuCategory({ category }) {
  return (
    <div className="menu-category">
      <h3 className="menu-category-title">{category.category}</h3>
      <ul className="menu-list">
        {category.items.map((item) => {
          const hasPrice = Boolean(item.price && item.price.trim());
          return (
            <li key={item.name} className="menu-item">
              <div className="menu-item-top">
                <span className="menu-item-name">{item.name}</span>
                <span className="menu-item-leader" aria-hidden="true" />
                {hasPrice ? (
                  <span className="menu-item-price">{item.price}</span>
                ) : null}
                <DietaryMark type={item.dietary} />
              </div>
              <p className="menu-item-desc">{item.description}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Menu() {
  const leftCategories = RESTAURANT.menu.filter((group) => group.column === 'left');
  const rightCategories = RESTAURANT.menu.filter((group) => group.column === 'right');

  return (
    <section id="menu" className="section menu-section" aria-labelledby="menu-heading">
      <div className="container">
        <CopperDivider variant="chilli" />

        <div className="menu-intro">
          <div>
            <p className="eyebrow">From the Kitchen</p>
            <h2 id="menu-heading" className="section-heading">
              The Menu
            </h2>
          </div>

          <div className="menu-legend" aria-label="Dietary key">
            <span className="menu-legend-item">
              <DietaryMark type="veg" />
              <span>Vegetarian</span>
            </span>
            <span className="menu-legend-item">
              <DietaryMark type="non-veg" />
              <span>Non-vegetarian</span>
            </span>
          </div>
        </div>

        <div className="menu-card">
          <div className="menu-card-header">
            <DriedChilliSvg className="spice-svg-sm menu-card-spice" />
            <span className="menu-card-title">{RESTAURANT.name}</span>
            <CinnamonStickSvg className="spice-svg-sm menu-card-spice" />
          </div>

          <div className="menu-columns">
            <div className="menu-column">
              {leftCategories.map((group) => (
                <MenuCategory key={group.category} category={group} />
              ))}
            </div>

            <div className="menu-column">
              {rightCategories.map((group) => (
                <MenuCategory key={group.category} category={group} />
              ))}
            </div>
          </div>

          <div className="menu-card-footer">
            <span>Dine-in family dining</span>
            <span aria-hidden="true">·</span>
            <span>{RESTAURANT.hours.summary}</span>
          </div>
        </div>

        <div className="menu-photos" aria-label="Featured dishes">
          {RESTAURANT.menuHighlights.map((photo) => (
            <figure key={photo.id} className="menu-photo-item">
              <div className="menu-photo-frame">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.objectPosition }}
                />
              </div>
              <figcaption className="menu-photo-caption">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
