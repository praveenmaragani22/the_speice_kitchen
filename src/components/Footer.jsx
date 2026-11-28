import { RESTAURANT } from '../data/restaurant.js';

export default function Footer() {
  const { name, address, phone, hours, footer } = RESTAURANT;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{name}</p>
          <p className="footer-address">{address.full}</p>
        </div>

        <div className="footer-contact">
          <a href={phone.href} className="footer-phone">
            {phone.display}
          </a>
          <p className="footer-hours">{hours.summary}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-credit">
          <a
            href={footer.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit-link"
          >
            {footer.creditText}
          </a>
        </p>
      </div>
    </footer>
  );
}
