'use client';
import styles from './fun.module.css';
import { Sparkle } from './Shapes';

/* Endless ticker band. The item list is rendered twice and the track slides by
   exactly half its width, so the loop has no seam. */
export default function Marquee({
  items,
  bg = 'var(--lime)',
  color = 'var(--ink)',
  starColor = 'var(--pink)',
  rotate = 0,
  duration = 28,
  reverse = false,
  className = '',
}) {
  const run = (copy) => (
    <div className={styles.marqueeGroup} aria-hidden={copy > 0 ? 'true' : undefined} key={copy}>
      {items.map((item, i) => (
        <span className={styles.marqueeItem} key={`${copy}-${i}`}>
          {item}
          <Sparkle size={26} color={starColor} className="fun-spin-fast" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`${styles.marquee} ${className}`}
      style={{ background: bg, color, transform: `rotate(${rotate}deg)` }}
    >
      <div
        className={styles.marqueeTrack}
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
