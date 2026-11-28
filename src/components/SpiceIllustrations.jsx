export function StarAniseSvg({ className = '', title = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width="44"
      height="44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 7C34.8 14 35.2 21 33.4 27C39 22 45 19.5 52 19C46 25 40 28.5 34.8 30.8C41.5 31.2 47.5 34 53.5 39C45.5 38.2 39 36 33.8 33.5C36.8 39.5 37.8 46.5 36.8 54.5C32.8 47.5 31.2 41 31.2 35C26 40 20.5 44 13.5 46.5C18 40 23.2 35.8 28.5 33.2C22 32.8 15.5 30.2 9.5 25.5C17 25.8 23.5 27.6 29 30C26.4 24 25.6 17 27 9.5C29.4 16 30.8 22 31.5 27.5" />
        <circle cx="32" cy="31.5" r="2.2" />
        <path d="M32 14V22M44.5 24.5L38 28.5M45 36.5L38.5 33.5M34.5 46.5L33 39.5M19.5 41L25.5 36.5M17 28L24.5 30.5" strokeWidth="0.9" opacity="0.7" />
      </g>
    </svg>
  );
}

export function CardamomPodSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 48"
      width="48"
      height="36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 31C16 20 26 13 40 13C46.5 13 51.5 15.5 54 19C50 26.5 42 34 28 36C20 37 14 35 12 31Z" />
        <path d="M12 31C9 33 7.5 35.5 6 38" />
        <path d="M15 29.5C23 23 35 19.5 51.5 18.5" strokeWidth="0.95" />
        <path d="M17.5 33C26.5 30.5 38 26.5 49 21.5" strokeWidth="0.9" opacity="0.75" />
        <path d="M19 23.5C27 18.5 37 16 46.5 15.5" strokeWidth="0.9" opacity="0.75" />
        <circle cx="31" cy="24.5" r="1.1" fill="currentColor" stroke="none" opacity="0.5" />
        <circle cx="35.5" cy="23" r="1.1" fill="currentColor" stroke="none" opacity="0.5" />
      </g>
    </svg>
  );
}

export function DriedChilliSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 44"
      width="54"
      height="33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 17C12 13 9 10 5 10" />
        <path d="M15 17C17 15.5 19.5 15 21 16.5C22.5 18 21.5 21 19 22.5C17 21 15.5 19 15 17Z" />
        <path d="M21 16.5C32 14.5 45 18 56 26.5C61 30.5 64 34 66 37.5C58 37.5 49 35 40 31C30 26.5 23 24 19 22.5" />
        <path d="M26 19.5C35 20.5 45 24 56.5 31.5" strokeWidth="0.9" opacity="0.7" />
        <path d="M33 24.5C38 26.5 42 28.5 46 30" strokeWidth="0.85" opacity="0.6" />
      </g>
    </svg>
  );
}

export function CinnamonStickSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 40"
      width="54"
      height="30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 26L53 10C57.5 8.5 61 12 60 16.5C59 20.5 55.5 23 51 24.5L16 34" />
        <path d="M11 26C8.5 27 8.5 32 11.5 34C14.5 35.8 18.5 34 18 30.5C17.6 28 14.5 27.5 13 29.5" />
        <path d="M18 28L55 14" strokeWidth="0.9" opacity="0.7" />
        <path d="M21 31.5L56 19" strokeWidth="0.9" opacity="0.6" />
        <path d="M52 10.5C55 11.5 56.5 14.5 55.5 18" strokeWidth="0.9" opacity="0.7" />
      </g>
    </svg>
  );
}

export function CopperDivider({ variant = 'star' }) {
  return (
    <div className="copper-divider" aria-hidden="true">
      <span className="copper-divider-line" />
      <span className="copper-divider-motif">
        {variant === 'chilli' ? (
          <DriedChilliSvg className="spice-svg-sm" />
        ) : variant === 'cinnamon' ? (
          <CinnamonStickSvg className="spice-svg-sm" />
        ) : variant === 'cardamom' ? (
          <CardamomPodSvg className="spice-svg-sm" />
        ) : (
          <StarAniseSvg className="spice-svg-sm" />
        )}
      </span>
      <span className="copper-divider-line" />
    </div>
  );
}

export function DietaryMark({ type }) {
  const isVeg = type === 'veg';
  const label = isVeg ? 'Vegetarian' : 'Non-vegetarian';

  return (
    <span
      className={`dietary-mark ${isVeg ? 'dietary-mark--veg' : 'dietary-mark--nonveg'}`}
      title={label}
      aria-label={label}
      role="img"
    >
      <span className="dietary-mark-symbol" aria-hidden="true" />
    </span>
  );
}
