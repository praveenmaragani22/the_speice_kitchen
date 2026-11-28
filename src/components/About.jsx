import { RESTAURANT } from '../data/restaurant.js';
import { CardamomPodSvg, CopperDivider, StarAniseSvg } from './SpiceIllustrations.jsx';

export default function About() {
  const { about } = RESTAURANT;

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <CopperDivider variant="star" />

        <div className="about-grid">
          <div className="about-lead">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-heading" className="section-heading">
              {about.heading}
            </h2>
            <div className="about-spice-pair" aria-hidden="true">
              <StarAniseSvg className="spice-svg-md" />
              <CardamomPodSvg className="spice-svg-md" />
            </div>
          </div>

          <div className="about-prose-wrap">
            <p className="about-body">{about.body}</p>

            <dl className="about-facts">
              {about.facts.map((fact) => (
                <div key={fact.label} className="about-fact-row">
                  <dt className="about-fact-label">{fact.label}</dt>
                  <dd className="about-fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
