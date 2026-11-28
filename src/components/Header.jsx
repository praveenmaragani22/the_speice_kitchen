import { RESTAURANT } from '../data/restaurant.js';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a href="#top" className="brand-wordmark">
          {RESTAURANT.name}
        </a>

        <nav className="header-nav" aria-label="Primary">
          <a href="#about" className="header-nav-link">
            About
          </a>
          <a href="#menu" className="header-nav-link">
            Menu
          </a>
          <a href="#gallery" className="header-nav-link">
            Gallery
          </a>
          <a href="#visit" className="header-nav-link">
            Visit
          </a>
        </nav>

        <a href={RESTAURANT.phone.href} className="header-call-btn">
          Call
        </a>
      </div>
    </header>
  );
}
