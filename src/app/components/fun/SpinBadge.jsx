'use client';
import { useId } from 'react';
import styles from './fun.module.css';

/* Round sticker with text running around the rim and something in the middle.
   The rim spins; the centre stays upright. */
export default function SpinBadge({
  text,
  size = 140,
  bg = 'var(--paper)',
  color = 'var(--ink)',
  children,
  className = '',
  style,
}) {
  const id = useId().replace(/:/g, '');
  return (
    <div
      className={`${styles.badge} ${className}`}
      style={{ width: size, height: size, background: bg, color, ...style }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className={`${styles.badgeRim} fun-spin`}>
        <defs>
          <path id={`rim-${id}`} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className={styles.badgeText} fill="currentColor">
          <textPath href={`#rim-${id}`} startOffset="0" textLength="462">
            {text}
          </textPath>
        </text>
      </svg>
      <div className={styles.badgeCenter}>{children}</div>
    </div>
  );
}
