'use client';
/* Sticker-style SVG props. Every shape takes `size`, `color`, `className` and
   `style`, draws with an ink outline, and is aria-hidden — they're decoration. */

const INK = 'var(--ink)';

function Svg({ size = 64, viewBox = '0 0 100 100', className, style, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      {children}
    </svg>
  );
}

/* Four-point sparkle */
export function Sparkle({ color = 'var(--lime)', stroke = 3, ...rest }) {
  return (
    <Svg {...rest}>
      <path
        d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z"
        fill={color}
        stroke={INK}
        strokeWidth={stroke}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* Many-pointed burst, the "NEW!" sticker shape */
function burstPoints(points, outer, inner) {
  const out = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    out.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return out.join(' ');
}

export function Burst({ color = 'var(--sun)', points = 12, inner = 36, stroke = 3, ...rest }) {
  return (
    <Svg {...rest}>
      <polygon
        points={burstPoints(points, 48, inner)}
        fill={color}
        stroke={INK}
        strokeWidth={stroke}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* Eight-petal flower */
export function Flower({ color = 'var(--pink)', center = 'var(--sun)', ...rest }) {
  return (
    <Svg {...rest}>
      {[0, 45, 90, 135].map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="50"
          rx="16"
          ry="46"
          fill={color}
          stroke={INK}
          strokeWidth="3"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="15" fill={center} stroke={INK} strokeWidth="3" />
    </Svg>
  );
}

export function Smiley({ color = 'var(--sun)', ...rest }) {
  return (
    <Svg {...rest}>
      <circle cx="50" cy="50" r="46" fill={color} stroke={INK} strokeWidth="3.5" />
      <ellipse cx="36" cy="40" rx="5" ry="8" fill={INK} />
      <ellipse cx="64" cy="40" rx="5" ry="8" fill={INK} />
      <path d="M28 58 Q50 82 72 58" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    </Svg>
  );
}

/* Wavy line — `width` sets the length, height follows */
export function Squiggle({ color = 'var(--pink)', width = 120, strokeWidth = 7, className, style }) {
  return (
    <svg
      width={width}
      height={width * 0.24}
      viewBox="0 0 120 29"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <path
        d="M4 16 C14 2, 24 2, 34 15 S54 28, 64 15 S84 2, 94 15 S110 26, 116 14"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Asterisk({ color = 'var(--orange)', ...rest }) {
  return (
    <Svg {...rest}>
      {[0, 60, 120].map((deg) => (
        <rect
          key={deg}
          x="40"
          y="2"
          width="20"
          height="96"
          rx="10"
          fill={color}
          stroke={INK}
          strokeWidth="3"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      {/* Cover the overlapping strokes in the middle */}
      <circle cx="50" cy="50" r="11" fill={color} />
    </Svg>
  );
}

export function Ring({ color = 'var(--blue)', ...rest }) {
  return (
    <Svg {...rest}>
      <circle cx="50" cy="50" r="38" fill="none" stroke={INK} strokeWidth="24" />
      <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="18" />
    </Svg>
  );
}

export function Bolt({ color = 'var(--sun)', ...rest }) {
  return (
    <Svg {...rest}>
      <path
        d="M58 2 L18 56 H46 L38 98 L84 40 H54 Z"
        fill={color}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function Heart({ color = 'var(--pink)', ...rest }) {
  return (
    <Svg {...rest}>
      <path
        d="M50 90 C20 70 4 52 4 32 C4 16 16 6 30 6 C40 6 46 12 50 20 C54 12 60 6 70 6 C84 6 96 16 96 32 C96 52 80 70 50 90Z"
        fill={color}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* Hand-drawn curly arrow pointing down-right */
export function CurlyArrow({ color = 'var(--ink)', size = 80, className, style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <path
        d="M10 14 C40 4, 66 18, 52 40 C42 56, 22 44, 34 30 C48 14, 78 34, 82 78"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M68 68 L82 82 L92 64" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Morphing goo blob — a div, since border-radius morphs are cheap */
export function Blob({ size = 120, color = 'var(--lilac)', className = '', style }) {
  return (
    <div
      aria-hidden="true"
      className={`fun-blob ${className}`}
      style={{ width: size, height: size, background: color, ...style }}
    />
  );
}
